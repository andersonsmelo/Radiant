// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_IR_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-ir",
  "unitId": "unit:rtg-2026:s-ir",
  "contentVersion": "rtg-2026-s-ir-v1",
  "locale": "en-US",
  "materialSha256": "31a05ee24e0f5e0b87ae5c579efdeead5ce67b9ca8febdb0d22189d607406c68",
  "presentation": {
    "title": "Interventional Radiology Deep Dive",
    "description": "Deepen interventional radiology in supervised simulation: vessels, imaging, room setup, protection, prep, records, and quality. Does not teach invasive procedures.",
    "unitTitle": "Interventional Radiology Deep Dive",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Interventional Radiology Deep Dive."
    }
  },
  "activities": {
    "activity:rtg-2026:s-ir:aula-01": {
      "step:rtg-2026:s-ir:aula-01:abertura": {
        "kind": "presentation",
        "title": "Vascular and Cross-Sectional Anatomy",
        "body": "Trace the arterial pathways to the aorta and locate the aorta and vena cava relative to the spine.",
        "dialogue": {
          "setting": "Anatomy lab with a vascular model",
          "lines": [
            {
              "text": "In the overview, I memorized the suite. Then Caio asked me where the catheter goes, and I froze."
            },
            {
              "text": "In the suite, if you know the map, you understand what shows up on the monitor. Nobody asks you to steer, but they do ask you to keep up."
            },
            {
              "text": "Grab the model. Start at the heart and name each segment all the way to the thigh. What comes after the arch?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-01:conceito": {
        "kind": "presentation",
        "title": "The Map the Catheter Follows",
        "body": "The aorta rises, forms the arch, and descends through the chest and abdomen. Near L4, it divides into the common iliac arteries. The external iliac continues as the femoral artery. In the upper limb: subclavian, axillary, and brachial, which divides into radial and ulnar. The groin, arm, and wrist are cited access sites. The common femoral passes under the inguinal ligament and can be compressed against the femoral head. The radial is relatively superficial. In cross section, the abdominal aorta lies left of the patient's spine and the inferior vena cava to the right. The invasive procedure is the physician's: you study the map to follow along.",
        "keyPoints": [
          "Aorta, common iliacs, external iliac, and femoral: the path to the thigh.",
          "Subclavian, axillary, brachial, radial, and ulnar: the path down the arm.",
          "Aorta to the left and vena cava to the right of the patient's spine."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the overview, you saw that interventional radiology uses an image-guided catheter. Where does the physician guide that catheter?",
        "help": "Remember what contrast makes visible on these images.",
        "feedback": {
          "correct": "That's right. The catheter enters a vessel and travels inside it, which is why the vascular map matters.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the overview, you saw that interventional radiology uses an image-guided catheter. Where does the physician guide that catheter?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:i1:a": {
            "label": "Outside the skin, over the area",
            "explanation": "That way the catheter wouldn't reach the target. Review what you saw about the image that guides the internal path."
          },
          "option:rtg-2026:s-ir:aula-01:i1:b": {
            "label": "Through the patient's digestive tract",
            "explanation": "The digestive tract isn't the route used in angiography. Check again what the contrast shows on the image."
          },
          "option:rtg-2026:s-ir:aula-01:i1:c": {
            "label": "Inside the blood vessels",
            "explanation": "That's right. The catheter enters a vessel and travels inside it, which is why the vascular map matters."
          },
          "option:rtg-2026:s-ir:aula-01:i1:d": {
            "label": "Through the airway, into the lungs",
            "explanation": "The airway isn't the route studied here. Review the definition from the interventional radiology overview."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Starting at the heart and heading toward the thigh, put the arterial segments in order along the path.",
        "help": "Think about where the large vessel stops being a single vessel.",
        "feedback": {
          "correct": "That's the path: up, around the arch, down, a split near L4, and into the thigh as the femoral artery.",
          "incorrect": "Check again: the aorta divides only after it passes through the abdomen. Start over from the arch."
        },
        "prompt": "Starting at the heart and heading toward the thigh, put the arterial segments in order along the path.",
        "items": {
          "item:rtg-2026:s-ir:aula-01:i2:5": "Femoral artery",
          "item:rtg-2026:s-ir:aula-01:i2:3": "Thoracic aorta and abdominal aorta",
          "item:rtg-2026:s-ir:aula-01:i2:2": "Aortic arch",
          "item:rtg-2026:s-ir:aula-01:i2:4": "Common iliac and external iliac arteries",
          "item:rtg-2026:s-ir:aula-01:i2:1": "Ascending aorta"
        }
      },
      "interaction:rtg-2026:s-ir:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each vessel to the feature taught in this lesson.",
        "help": "First, separate the two large vessels of the abdomen.",
        "feedback": {
          "correct": "That's right. Two vessels are placed by region and two by side of the spine, always the patient's side.",
          "incorrect": "Review the concept. Two pairs refer to a side of the patient's spine, and two describe where the vessel runs."
        },
        "prompt": "Match each vessel to the feature taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-01:i3:1": {
            "left": "Common femoral",
            "right": "Passes under the inguinal ligament"
          },
          "pair:rtg-2026:s-ir:aula-01:i3:2": {
            "left": "Radial",
            "right": "Relatively superficial vessel"
          },
          "pair:rtg-2026:s-ir:aula-01:i3:3": {
            "left": "Abdominal aorta",
            "right": "To the left of the patient's spine"
          },
          "pair:rtg-2026:s-ir:aula-01:i3:4": {
            "left": "Inferior vena cava",
            "right": "To the right of the patient's spine"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On the model, Prof. Lia points to the wrist and asks for the path back to the subclavian. Which sequence is correct?",
        "help": "The radial arises from a split. Which artery divides?",
        "feedback": {
          "correct": "That's right. From the wrist toward the chest, you reverse the path down the arm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On the model, Prof. Lia points to the wrist and asks for the path back to the subclavian. Which sequence is correct?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:i4:a": {
            "label": "Radial, brachial, axillary, and subclavian",
            "explanation": "That's right. From the wrist toward the chest, you reverse the path down the arm."
          },
          "option:rtg-2026:s-ir:aula-01:i4:b": {
            "label": "Radial, axillary, brachial, and subclavian",
            "explanation": "The axillary is closer to the chest than the brachial. Check the order again, starting from the subclavian."
          },
          "option:rtg-2026:s-ir:aula-01:i4:c": {
            "label": "Ulnar, radial, femoral, and subclavian",
            "explanation": "The femoral belongs to the lower limb. Review the path down the arm in the concept."
          },
          "option:rtg-2026:s-ir:aula-01:i4:d": {
            "label": "Brachial, radial, subclavian, and axillary",
            "explanation": "This sequence doesn't start at the wrist, and the axillary is out of place. Start over from the radial."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A study sheet describes an axial slice of the abdomen: \"large vessel to the right of the patient's spine, parallel to the aorta.\" Which vessel does the sheet describe?",
        "help": "Whose side does the sheet give? Compare it with the concept.",
        "feedback": {
          "correct": "That's right. To the right of the patient's spine and parallel to the aorta: that's the inferior vena cava.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A study sheet describes an axial slice of the abdomen: \"large vessel to the right of the patient's spine, parallel to the aorta.\" Which vessel does the sheet describe?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:i5:a": {
            "label": "The abdominal aorta",
            "explanation": "The sheet says the vessel runs parallel to the aorta, and the aorta lies to the left of the patient's spine. Check the sides again."
          },
          "option:rtg-2026:s-ir:aula-01:i5:b": {
            "label": "The celiac trunk",
            "explanation": "The celiac trunk is a branch of the aorta, not a vessel running parallel to it. Review the large vessels of the abdomen."
          },
          "option:rtg-2026:s-ir:aula-01:i5:c": {
            "label": "The common femoral artery",
            "explanation": "The femoral is already in the thigh, outside an abdominal slice. Review where it begins."
          },
          "option:rtg-2026:s-ir:aula-01:i5:d": {
            "label": "The inferior vena cava",
            "explanation": "That's right. To the right of the patient's spine and parallel to the aorta: that's the inferior vena cava."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-01:fecho": {
        "kind": "presentation",
        "title": "The Map in Your Head",
        "body": "You can now follow the paths from the thigh and the wrist to the aorta and locate the aorta and inferior vena cava relative to the patient's spine. This map helps you follow the procedure without replacing the physician's work.",
        "dialogue": {
          "lines": [
            {
              "text": "Next time a vessel shows up on the monitor, try to say where it came from before you ask."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-02": {
      "step:rtg-2026:s-ir:aula-02:abertura": {
        "kind": "presentation",
        "title": "Imaging and Equipment",
        "body": "Tell fluoroscopy apart from image acquisition mode and say what the signals, alarm, and control panel need to show.",
        "dialogue": {
          "setting": "Interventional simulation suite, no patient",
          "lines": [
            {
              "text": "In the class video, the image was running live, and suddenly I heard a sound in the room. What did that mean?"
            },
            {
              "text": "In here, every sound and every light means something. Today you learn to read them without touching anything."
            },
            {
              "text": "Before you look at the screen, think: what needs to alert the people in the room, and what needs to show on the equipment?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-02:conceito": {
        "kind": "presentation",
        "title": "What the Suite Shows and Signals",
        "body": "Fluoroscopy converts x-rays into live video to guide the procedure. Image acquisition mode records the sequence at a higher dose rate than fluoroscopy. Digital subtraction angiography subtracts the image without contrast from the images with contrast, highlighting vessels. Misaligned images create artifacts; repeating them requires more contrast and radiation. While radiation is being produced, a warning light stays on at the entrance to the controlled area. The fluoroscopy timer adds up fluoroscopy time: at the end of a preset interval, typically 5 minutes, an audible alarm sounds. The equipment displays voltage, current, and time; in fluoroscopy, also the kerma-area product (KAP, or dose-area product, DAP) and cumulative reference air kerma.",
        "keyPoints": [
          "Fluoroscopy guides; acquisition records; subtraction highlights vessels.",
          "Signals and alarms inform: you describe and report to your supervisor.",
          "During training, operate only under direct supervision of a qualified professional."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the suite overview, you saw what the contrast injected through the catheter is for. What does it do on the image?",
        "help": "What appears on the screen after the injection that wasn't there before?",
        "feedback": {
          "correct": "That's right. Contrast makes the vessels visible on the images. Today you'll see how the suite signals when those images are taken.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the suite overview, you saw what the contrast injected through the catheter is for. What does it do on the image?",
        "options": {
          "option:rtg-2026:s-ir:aula-02:i1:a": {
            "label": "Makes the vessels visible",
            "explanation": "That's right. Contrast makes the vessels visible on the images. Today you'll see how the suite signals when those images are taken."
          },
          "option:rtg-2026:s-ir:aula-02:i1:b": {
            "label": "Reduces scatter radiation",
            "explanation": "Contrast isn't a protective barrier. Review what it changes on the image."
          },
          "option:rtg-2026:s-ir:aula-02:i1:c": {
            "label": "Replaces the x-ray beam",
            "explanation": "Without the beam, there's no image. Check the role of contrast again."
          },
          "option:rtg-2026:s-ir:aula-02:i1:d": {
            "label": "Keeps the patient still",
            "explanation": "Contrast doesn't immobilize anyone. Review what it shows on the screen."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a study scenario, the suite is producing x-rays. According to the lesson's source, where do you expect to see a warning light on?",
        "help": "Think about who needs to know about the exposure before opening the door.",
        "feedback": {
          "correct": "That's right. The warning light at the entrance to the controlled area stays on while radiation is being produced, to prevent accidental entry.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a study scenario, the suite is producing x-rays. According to the lesson's source, where do you expect to see a warning light on?",
        "options": {
          "option:rtg-2026:s-ir:aula-02:i2:a": {
            "label": "On the supply cart in the room",
            "explanation": "The cart holds supplies and doesn't warn anyone arriving. Review what the source says about the entrance."
          },
          "option:rtg-2026:s-ir:aula-02:i2:b": {
            "label": "At the controlled area entrance",
            "explanation": "That's right. The warning light at the entrance to the controlled area stays on while radiation is being produced, to prevent accidental entry."
          },
          "option:rtg-2026:s-ir:aula-02:i2:c": {
            "label": "On the patient's exam table",
            "explanation": "The table doesn't warn people arriving at the door. Check the concept again."
          },
          "option:rtg-2026:s-ir:aula-02:i2:d": {
            "label": "On the room's image monitor",
            "explanation": "The monitor shows the image and doesn't warn people coming in. Review the concept."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do right now?",
        "help": "Compare each option with what the team is about to do, and remember who runs the room.",
        "feedback": {
          "correct": "That's right. Repeating images requires more contrast and radiation, and the team can act before that. You describe what you heard; the team decides what to do.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do right now?",
        "context": "In a supervised simulation of abdominal digital subtraction angiography, the image without contrast has already been taken, and the team is getting ready for the contrast images. At the team's request, Ms. Marta, a simulated patient, holds her breath but says quietly that she can't hold it. The team is looking at the screen.",
        "options": {
          "option:rtg-2026:s-ir:aula-02:i3:a": {
            "label": "Stay quiet, since subtraction will handle it",
            "explanation": "In the abdomen, breathing motion affects subtraction, and the team needs to know what she said. Review the principle from the lesson."
          },
          "option:rtg-2026:s-ir:aula-02:i3:b": {
            "label": "Take a new image without contrast on your own",
            "explanation": "Activating the equipment on your own is outside your role. Review who operates during training."
          },
          "option:rtg-2026:s-ir:aula-02:i3:c": {
            "label": "Tell the team what she just said",
            "explanation": "That's right. Repeating images requires more contrast and radiation, and the team can act before that. You describe what you heard; the team decides what to do."
          },
          "option:rtg-2026:s-ir:aula-02:i3:d": {
            "label": "Wait until the end to tell the supervisor",
            "explanation": "By the end, the contrast images will already be taken, and the team couldn't act sooner. Check again when to speak up."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each term from the suite to what it does or shows.",
        "help": "First, find the term that records images.",
        "feedback": {
          "correct": "That's right. Guiding, recording, timing, and reporting values: four different roles.",
          "incorrect": "Review the concept. One term is live video, one is recording, one warns about time, and one reports values."
        },
        "prompt": "Match each term from the suite to what it does or shows.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-02:i4:1": {
            "left": "Fluoroscopy",
            "right": "Converts x-rays into video for guidance"
          },
          "pair:rtg-2026:s-ir:aula-02:i4:2": {
            "left": "Acquisition mode",
            "right": "Records the sequence, with more dose"
          },
          "pair:rtg-2026:s-ir:aula-02:i4:3": {
            "left": "Fluoroscopy timer",
            "right": "Sounds an alarm at the end of the preset interval"
          },
          "pair:rtg-2026:s-ir:aula-02:i4:4": {
            "left": "Equipment control panel",
            "right": "Shows voltage, current, time, kerma-area product, and cumulative air kerma"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do in this situation?",
        "help": "Who needs to know this now, and what does that person need to hear?",
        "feedback": {
          "correct": "That's right. These displays are part of what's expected of fluoroscopy equipment. The facility assesses what's missing and whether the equipment stays in use.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do in this situation?",
        "context": "On a site visit to another facility, you watch a simulation suite being set up with equipment from a different manufacturer. Looking at the control panel, you can't find any display of voltage, current, fluoroscopy time, or kerma-area product. The supervisor is talking on the other side of the room.",
        "options": {
          "option:rtg-2026:s-ir:aula-02:i5:a": {
            "label": "Find the menu and change the display yourself",
            "explanation": "Changing the panel on your own is outside your role. Review who operates during training."
          },
          "option:rtg-2026:s-ir:aula-02:i5:b": {
            "label": "Assume it's normal for this brand and move on",
            "explanation": "The source expects these displays on fluoroscopy equipment, and the brand doesn't change that. Check again what the equipment should show."
          },
          "option:rtg-2026:s-ir:aula-02:i5:c": {
            "label": "Make a note to bring it up in the next class",
            "explanation": "Meanwhile, the equipment stays in use without the supervisor knowing. Review when to report a problem."
          },
          "option:rtg-2026:s-ir:aula-02:i5:d": {
            "label": "Tell the supervisor what isn't displayed",
            "explanation": "That's right. These displays are part of what's expected of fluoroscopy equipment. The facility assesses what's missing and whether the equipment stays in use."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-02:fecho": {
        "kind": "presentation",
        "title": "Each Mode Has Its Job",
        "body": "You can now explain what fluoroscopy and image acquisition mode are for, recognize the suite's signals and alarm, and say what the equipment should display. If a display is missing, you describe it and report it to your supervisor.",
        "dialogue": {
          "lines": [
            {
              "text": "When you walk into a new room, check the control panel before the screen. Then tell me what you found."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-03": {
      "step:rtg-2026:s-ir:aula-03:abertura": {
        "kind": "presentation",
        "title": "Devices and the Suite",
        "body": "Name the devices used in the procedure and check what the suite needs to have and display.",
        "dialogue": {
          "setting": "Simulation bench next to the suite",
          "lines": [
            {
              "text": "I opened the scenario list and read sheath, guidewire, balloon, and stent. It sounds like a fishing catalog."
            },
            {
              "text": "Everyone thinks that at first. In the suite, someone asks for things by name, and you need to know what they mean without touching what isn't yours."
            },
            {
              "text": "Nice division of labor. Before opening anything, what can you check just by reading the list and looking around the room?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-03:conceito": {
        "kind": "presentation",
        "title": "Know It by Name, Check It Against the List",
        "body": "A catheter is a long, thin plastic tube. A sheath is a tube placed in the access artery. The guidewire's position is checked under fluoroscopy. A balloon catheter has a small balloon at its tip. A stent is a mesh, delivered collapsed on a catheter, that expands against the vessel wall. A closure device seals the puncture. You recognize them but don't handle them on a patient. The suite is a controlled area: access is limited to essential personnel, with a radiation symbol and warning light. Lead curtains and mobile shields protect the team. A ceiling-suspended shield protects the eyes and thyroid without blocking the view of the patient.",
        "keyPoints": [
          "The source checklist requires equipment that is available and not past its expiration date.",
          "Warning light on: radiation is being produced, so don't enter unless needed.",
          "Recognizing and checking is your part; handling items on a patient is not."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the overview, you saw that the interventional suite is a controlled area. Who may enter it?",
        "help": "Think about who the procedure really needs inside the room.",
        "feedback": {
          "correct": "That's right. Access is limited to them; a visitor enters only as an exception, escorted by someone who knows the protective measures.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the overview, you saw that the interventional suite is a controlled area. Who may enter it?",
        "options": {
          "option:rtg-2026:s-ir:aula-03:i1:a": {
            "label": "Anyone who works in any hospital department",
            "explanation": "Working at the hospital isn't enough. Review who the procedure actually needs."
          },
          "option:rtg-2026:s-ir:aula-03:i1:b": {
            "label": "Any companion who wants to stay with the patient",
            "explanation": "Visitors enter only as an exception, escorted by a team member. Check the rule again."
          },
          "option:rtg-2026:s-ir:aula-03:i1:c": {
            "label": "Visitors, as long as they wear a lead apron",
            "explanation": "An apron doesn't authorize entry. Review what determines access to the suite."
          },
          "option:rtg-2026:s-ir:aula-03:i1:d": {
            "label": "The necessary staff and the patient",
            "explanation": "That's right. Access is limited to them; a visitor enters only as an exception, escorted by someone who knows the protective measures."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each device to the description taught in this lesson.",
        "help": "Start with the item that isn't a tube.",
        "feedback": {
          "correct": "That's right. Entry, balloon, mesh, and closure: now the scenario list makes sense.",
          "incorrect": "Review the concept. Find which item sits at the vessel entry and which one is used at the end."
        },
        "prompt": "Match each device to the description taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-03:i2:1": {
            "left": "Sheath",
            "right": "Tube placed in the access artery"
          },
          "pair:rtg-2026:s-ir:aula-03:i2:2": {
            "left": "Balloon catheter",
            "right": "Thin tube with a small balloon at the tip"
          },
          "pair:rtg-2026:s-ir:aula-03:i2:3": {
            "left": "Stent",
            "right": "Mesh that expands against the vessel wall"
          },
          "pair:rtg-2026:s-ir:aula-03:i2:4": {
            "left": "Closure device",
            "right": "Can seal the small puncture in the artery"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You arrive at the simulation suite to pick up the list and see the warning light above the door is on. What does this signal mean?",
        "help": "Think about who this signal protects, and from what.",
        "feedback": {
          "correct": "That's right. The warning light stays on while radiation is being produced, and only those the procedure needs may enter.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You arrive at the simulation suite to pick up the list and see the warning light above the door is on. What does this signal mean?",
        "options": {
          "option:rtg-2026:s-ir:aula-03:i3:a": {
            "label": "The room is ready for cleaning",
            "explanation": "This signal isn't about cleaning. Review the warning that goes with the light on the door."
          },
          "option:rtg-2026:s-ir:aula-03:i3:b": {
            "label": "Radiation is on: don't go in now",
            "explanation": "That's right. The warning light stays on while radiation is being produced, and only those the procedure needs may enter."
          },
          "option:rtg-2026:s-ir:aula-03:i3:c": {
            "label": "The procedure has just ended",
            "explanation": "It's the opposite: the light comes on during the procedure. Check the concept again."
          },
          "option:rtg-2026:s-ir:aula-03:i3:d": {
            "label": "The team is asking for backup",
            "explanation": "The light isn't a call for help. Review what it tells people outside."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this package?",
        "help": "Who decides what to do with an item that doesn't meet the standard?",
        "feedback": {
          "correct": "That's right. Keeping the package sealed preserves what you found, and the team decides what to do before the start.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this package?",
        "context": "At the simulated bench, you check the scenario's supply list. Everything matches except one guidewire package that is past its expiration date. Caio is at the other end of the room helping another group, and the scenario starts in a few minutes.",
        "options": {
          "option:rtg-2026:s-ir:aula-03:i4:a": {
            "label": "Swap it for one from the cabinet without saying anything",
            "explanation": "The team wouldn't know about the problem or the swap. Review what needs to be reported right away."
          },
          "option:rtg-2026:s-ir:aula-03:i4:b": {
            "label": "Use it anyway, since it's only a simulation",
            "explanation": "Simulation exists to build the right habit. Check the safety standard on expiration dates again."
          },
          "option:rtg-2026:s-ir:aula-03:i4:c": {
            "label": "Leave it sealed and report it to the team now",
            "explanation": "That's right. Keeping the package sealed preserves what you found, and the team decides what to do before the start."
          },
          "option:rtg-2026:s-ir:aula-03:i4:d": {
            "label": "Fix the date on the list and keep checking",
            "explanation": "Changing the record hides the discrepancy. You don't correct a record on your own: describe what you found."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which response follows what you studied?",
        "help": "Two criteria apply here: the signal on the door and who is needed.",
        "feedback": {
          "correct": "That's right. With the light on, radiation is present in the suite, and access is limited to those the procedure needs. The team decides the rest.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which response follows what you studied?",
        "context": "During an observation rotation, a sales representative from a supplier shows up in the hallway with a catalog. The suite's warning light is on, and they ask if they can step in quickly to talk to the physician, since they brought an apron.",
        "options": {
          "option:rtg-2026:s-ir:aula-03:i5:a": {
            "label": "Don't take them in, and let the team know",
            "explanation": "That's right. With the light on, radiation is present in the suite, and access is limited to those the procedure needs. The team decides the rest."
          },
          "option:rtg-2026:s-ir:aula-03:i5:b": {
            "label": "Open the door and go in with them quickly",
            "explanation": "Opening the door with the light on goes against the warning. Review what the signal requires."
          },
          "option:rtg-2026:s-ir:aula-03:i5:c": {
            "label": "Let them in, since they're already wearing an apron",
            "explanation": "An apron protects, but it doesn't grant access. Check again who may enter."
          },
          "option:rtg-2026:s-ir:aula-03:i5:d": {
            "label": "Go in alone and call the physician right away",
            "explanation": "The light applies to you too, and the request isn't part of the procedure. Review the warning on the door."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-03:fecho": {
        "kind": "presentation",
        "title": "List and Suite Checked",
        "body": "You can now recognize a sheath, balloon catheter, stent, and closure device, check expiration dates, and verify the suite's signals and protective devices. Anything that doesn't match, you leave as it is and report to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Okay, the fishing catalog is now a checklist. Now I just have to stop calling the balloon a party balloon."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-04": {
      "step:rtg-2026:s-ir:aula-04:abertura": {
        "kind": "presentation",
        "title": "Infection Control and Radiation Protection",
        "body": "Apply the right care with shielding and dosimeters, and know when to stop over a sterile field or contamination concern.",
        "dialogue": {
          "setting": "Locker room and hallway outside the simulation suite",
          "lines": [
            {
              "text": "Apron, thyroid shield, glasses, dosimeter. Putting them on is the easy part. The hard part is remembering how each one protects you while you move."
            },
            {
              "text": "What about the sterile field on the table? I'm scared to walk near it. What if I touch it and don't even notice?"
            },
            {
              "text": "Those are two different questions, Duda. What protects you from radiation, and what protects the patient from infection? Sort them out before you answer."
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-04:conceito": {
        "kind": "presentation",
        "title": "Two Kinds of Protection Work Together",
        "body": "For infection, follow facility protocol. In the simulation, you don't touch the sterile field: if in doubt, stop and speak up. For radiation, the facility chooses the protective garments: lead equivalence is on the label, and integrity is checked by imaging periodically. A front-only apron doesn't protect you when you turn your back. The thyroid shield fits snugly, glasses fit closely, and the ceiling shield stays near the patient. In a simple model, doubling the distance cuts your dose to one quarter. A dosimeter has a single user; the facility sets the exchange cycle, usually 1 to 3 months. Report suspected accidental exposure to the radiation safety officer.",
        "keyPoints": [
          "Unsure about the sterile field or contamination? Stop, don't touch, and speak up.",
          "Shielding isn't just putting it on: fit and integrity matter.",
          "Each dosimeter has a single user."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Before shielding, a quick review: in the overview, you saw that the team receives radiation in the suite. Where does it come from?",
        "help": "The beam is aimed at the patient. What comes out of there?",
        "feedback": {
          "correct": "That's right. Scatter is the main source for the team, which is why shielding and distance matter.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Before shielding, a quick review: in the overview, you saw that the team receives radiation in the suite. Where does it come from?",
        "options": {
          "option:rtg-2026:s-ir:aula-04:i1:a": {
            "label": "The image monitor in the imaging room",
            "explanation": "The monitor only displays video. Review what happens to the beam in the body."
          },
          "option:rtg-2026:s-ir:aula-04:i1:b": {
            "label": "Scatter radiation from the patient",
            "explanation": "That's right. Scatter is the main source for the team, which is why shielding and distance matter."
          },
          "option:rtg-2026:s-ir:aula-04:i1:c": {
            "label": "The dosimeter the team wears",
            "explanation": "The dosimeter measures exposure; it doesn't produce it. Check the source again."
          },
          "option:rtg-2026:s-ir:aula-04:i1:d": {
            "label": "The contrast inside the vessel",
            "explanation": "Contrast enhances the image and doesn't emit radiation toward the team. Review where scatter comes from."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each piece of shielding to the care the lesson highlighted.",
        "help": "For each barrier, look for the gap that would let radiation through.",
        "feedback": {
          "correct": "That's right. For each barrier, protection depends on how you use it, not just on the item.",
          "incorrect": "Review the concept and think about where scatter could get past each barrier."
        },
        "prompt": "Match each piece of shielding to the care the lesson highlighted.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-04:i2:1": {
            "left": "Front-only apron",
            "right": "Don't turn your back to the source"
          },
          "pair:rtg-2026:s-ir:aula-04:i2:2": {
            "left": "Thyroid shield",
            "right": "Covers the whole gland and fits snugly"
          },
          "pair:rtg-2026:s-ir:aula-04:i2:3": {
            "left": "Lead glasses",
            "right": "Minimal gap around the eyes"
          },
          "pair:rtg-2026:s-ir:aula-04:i2:4": {
            "left": "Ceiling-suspended shield",
            "right": "Stays close to the patient"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a radiation protection simulation, you move from 1 m to 2 m away from the part of the patient in the beam, changing nothing else. In the lesson's simple model, which applies only to this setup, what happens to your scatter dose?",
        "help": "The drop with distance isn't a simple proportion.",
        "feedback": {
          "correct": "That's right. In this setup, doubling the distance cuts your dose to one quarter. The calculation is about your exposure, not the patient's dose.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a radiation protection simulation, you move from 1 m to 2 m away from the part of the patient in the beam, changing nothing else. In the lesson's simple model, which applies only to this setup, what happens to your scatter dose?",
        "options": {
          "option:rtg-2026:s-ir:aula-04:i3:a": {
            "label": "The same, since the beam is the same",
            "explanation": "The beam is the same, but you moved away from the source of scatter. Review the distance rule."
          },
          "option:rtg-2026:s-ir:aula-04:i3:b": {
            "label": "Half the value at 1 m",
            "explanation": "The drop is larger than a simple proportion. Check again what the concept says about doubling the distance."
          },
          "option:rtg-2026:s-ir:aula-04:i3:c": {
            "label": "One quarter of the value at 1 m",
            "explanation": "That's right. In this setup, doubling the distance cuts your dose to one quarter. The calculation is about your exposure, not the patient's dose."
          },
          "option:rtg-2026:s-ir:aula-04:i3:d": {
            "label": "Double, because there's more area",
            "explanation": "That's backward: moving away reduces the dose. Review the distance rule."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do right now?",
        "help": "Who can assess the field, and what does that person need to know?",
        "feedback": {
          "correct": "That's right. When in doubt about the field, you stop and tell. The team decides what to do with the information.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do right now?",
        "context": "In a simulated scenario with a manikin, the team has already prepared the table. As you move to your spot, you feel your apron sleeve brush the edge of the field. Nobody was looking at you, and you can't be sure whether you touched it.",
        "options": {
          "option:rtg-2026:s-ir:aula-04:i4:a": {
            "label": "Stop where you are and say what may have happened",
            "explanation": "That's right. When in doubt about the field, you stop and tell. The team decides what to do with the information."
          },
          "option:rtg-2026:s-ir:aula-04:i4:b": {
            "label": "Straighten the field by hand so it looks like before",
            "explanation": "You don't touch the field in this simulation, and moving it hides what happened. Review your role."
          },
          "option:rtg-2026:s-ir:aula-04:i4:c": {
            "label": "Wait until the scenario ends to mention it privately",
            "explanation": "Until then, the team would go on without the information. Check again when to speak up."
          },
          "option:rtg-2026:s-ir:aula-04:i4:d": {
            "label": "Keep quiet, since you're not sure you touched it",
            "explanation": "The uncertainty is exactly why you speak up. Review what to do when you're in doubt."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which action follows what you studied?",
        "help": "Whose dose would that dosimeter record?",
        "feedback": {
          "correct": "That's right. Each dosimeter has a single user. The supervisor decides how you proceed in the rotation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which action follows what you studied?",
        "context": "On a shift during a supervised clinical rotation, you realize at the door of the controlled area that you left your dosimeter at home. A classmate from another shift says theirs is in the locker and you can borrow it just for today.",
        "options": {
          "option:rtg-2026:s-ir:aula-04:i5:a": {
            "label": "Wear your classmate's and write it in your notebook",
            "explanation": "The reading would be mixed with your classmate's. Review how many users each dosimeter has."
          },
          "option:rtg-2026:s-ir:aula-04:i5:b": {
            "label": "Go in without a dosimeter, just to observe",
            "explanation": "Individual monitoring applies to anyone working in a controlled area, and the facility decides how you proceed. Check the rule again."
          },
          "option:rtg-2026:s-ir:aula-04:i5:c": {
            "label": "Go in with the control dosimeter from the cabinet",
            "explanation": "The control dosimeter is stored outside the controlled area and isn't for personal use. Review the rule for use."
          },
          "option:rtg-2026:s-ir:aula-04:i5:d": {
            "label": "Don't go in, and tell the supervisor",
            "explanation": "That's right. Each dosimeter has a single user. The supervisor decides how you proceed in the rotation."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-04:fecho": {
        "kind": "presentation",
        "title": "Protect and Speak Up",
        "body": "You can now separate infection protection from radiation protection, name the care each barrier needs, and use your dosimeter the way the facility requires. When in doubt about the field or contamination, you stop, don't touch anything, and speak up.",
        "dialogue": {
          "lines": [
            {
              "text": "A good question before you go in: is my shielding intact, snug, and facing the right way?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-05": {
      "step:rtg-2026:s-ir:aula-05:abertura": {
        "kind": "presentation",
        "title": "Patient Prep, Contrast, and the Team",
        "body": "Gather what the patient reports during prep and bring any new symptom after contrast to the team.",
        "dialogue": {
          "setting": "Prep room, simulated patient encounter",
          "lines": [
            {
              "text": "Last time, that liquid gave me a strange hot flush. And I took my medicine today, just so you know. Is that a problem?",
              "name": "Ms. Marta"
            },
            {
              "text": "I think I know the answer about the heat. Not about the medicine. Can I answer just the part I know?"
            },
            {
              "text": "Before you answer, think: what information did she just give, and who on the team needs to hear it?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-05:conceito": {
        "kind": "presentation",
        "title": "Listen, Write It Down, Tell the Team",
        "body": "For prep, RadiologyInfo lists what the patient should report: medications, allergies, especially to iodinated contrast, illnesses, and possible pregnancy. The patient removes jewelry, removable dentures, eyeglasses, and metal objects. With iodinated contrast, the source mentions warmth and a metallic taste for a few minutes. Serious reactions are very uncommon, but itching, hives, nausea, shortness of breath, or swelling may occur; a rash can appear hours or days later. In the source, the physician makes the incision, the imaging professional obtains the images, and the radiologist interprets them and signs the report. Your facility’s protocol defines roles. You don't choose or administer contrast or medication. New symptom: call the team.",
        "keyPoints": [
          "What the patient reports goes on the form and to the team.",
          "You don't decide whether a symptom is minor: call the team.",
          "Prescribing, choosing, and administering are not student tasks."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the lesson on the vascular map, you saw who performs the invasive procedure. Who guides the catheter through the vessels?",
        "help": "Review the last sentence of the concept in the first lesson.",
        "feedback": {
          "correct": "That's right. The physician performs the invasive procedure. The team provides support according to protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the lesson on the vascular map, you saw who performs the invasive procedure. Who guides the catheter through the vessels?",
        "options": {
          "option:rtg-2026:s-ir:aula-05:i1:a": {
            "label": "The student, using the manikin",
            "explanation": "Simulation is for following along, not for performing the procedure on a patient. Review whose role it is."
          },
          "option:rtg-2026:s-ir:aula-05:i1:b": {
            "label": "The imaging professional who directs the beam",
            "explanation": "In the overview, the imaging professional directs the beam and records images without performing the invasive procedure. Check the concept again."
          },
          "option:rtg-2026:s-ir:aula-05:i1:c": {
            "label": "Whoever happens to be closest",
            "explanation": "Roles aren't defined by who's closest. Review each person's role."
          },
          "option:rtg-2026:s-ir:aula-05:i1:d": {
            "label": "The physician qualified for it",
            "explanation": "That's right. The physician performs the invasive procedure. The team provides support according to protocol."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each person to what the source and this lesson assign to them.",
        "help": "First, find the row that describes working with the finished images.",
        "feedback": {
          "correct": "That's right. Each role is clear, and yours is getting the information to whoever decides.",
          "incorrect": "Review the concept. Start with your own role, which includes no procedure on the patient."
        },
        "prompt": "Match each person to what the source and this lesson assign to them.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-05:i2:1": {
            "left": "Physician performing the procedure",
            "right": "Makes the incision for access"
          },
          "pair:rtg-2026:s-ir:aula-05:i2:2": {
            "left": "Radiologist",
            "right": "Interprets the images and signs the report"
          },
          "pair:rtg-2026:s-ir:aula-05:i2:3": {
            "left": "Imaging professional, in the source",
            "right": "Obtains the exam images"
          },
          "pair:rtg-2026:s-ir:aula-05:i2:4": {
            "left": "Student in the simulation",
            "right": "Observes, takes notes, and reports to the team"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this information?",
        "help": "Ask yourself: is this information mine to decide on or to pass along?",
        "feedback": {
          "correct": "That's right. Prior allergy and medications are prep data. The team decides what to do with them.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this information?",
        "context": "During simulated prep, Ms. Marta says that years ago she had hives after contrast and that she took her usual medication today. Those fields on the form are still blank, and Prof. Lia is in the next room.",
        "options": {
          "option:rtg-2026:s-ir:aula-05:i3:a": {
            "label": "Record it as the form asks and tell the team",
            "explanation": "That's right. Prior allergy and medications are prep data. The team decides what to do with them."
          },
          "option:rtg-2026:s-ir:aula-05:i3:b": {
            "label": "Explain that today's contrast will be different",
            "explanation": "Choosing the contrast isn't within your scope, and the promise has no basis. Review your role."
          },
          "option:rtg-2026:s-ir:aula-05:i3:c": {
            "label": "Say hives are mild and don't need to be recorded",
            "explanation": "The team would lose important information. Check again what goes on the form."
          },
          "option:rtg-2026:s-ir:aula-05:i3:d": {
            "label": "Tell her to skip the medication next time",
            "explanation": "Advising on medication is another professional's job. Review what your part is."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your immediate action?",
        "help": "Who needs to know about this first?",
        "feedback": {
          "correct": "That's right. You don't judge severity or manage the reaction: you stay with him, repeat what he said, and the team takes over.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your immediate action?",
        "context": "In a simulated scenario, Mr. Jorge, a fictional patient, has just received contrast from another team member. He says his throat feels strange, he's short of breath, and his arm has started to itch. You're beside the table, and the others are in the control room.",
        "options": {
          "option:rtg-2026:s-ir:aula-05:i4:a": {
            "label": "Ask him to breathe deeply and wait for it to pass",
            "explanation": "Waiting leaves the team without a symptom they need to hear about. Review what to do with a new symptom."
          },
          "option:rtg-2026:s-ir:aula-05:i4:b": {
            "label": "Get a medication from the cart in the room",
            "explanation": "Choosing or administering medication isn't your role. The team manages the reaction."
          },
          "option:rtg-2026:s-ir:aula-05:i4:c": {
            "label": "Stay with him and call the team right away",
            "explanation": "That's right. You don't judge severity or manage the reaction: you stay with him, repeat what he said, and the team takes over."
          },
          "option:rtg-2026:s-ir:aula-05:i4:d": {
            "label": "Note it on the form and report it at the end",
            "explanation": "Recording matters, but not before reporting. Check again when the team needs to know."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which response follows what you studied?",
        "help": "Does being in a hurry change whose task it is?",
        "feedback": {
          "correct": "That's right. Each task belongs to whoever the facility authorizes for it, per protocol. Taking the request to your supervisor keeps things safe.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which response follows what you studied?",
        "context": "During a supervised clinical rotation, the suite is busy. A coworker says, \"Draw up the syringe and inject it for me. It's the same contrast as yesterday, and I'll confirm with the supervisor later.\" You have never been assigned this task at the facility.",
        "options": {
          "option:rtg-2026:s-ir:aula-05:i5:a": {
            "label": "Draw it up, since it's the same contrast",
            "explanation": "Repeating yesterday's contrast doesn't give you this role. Review the student's limits."
          },
          "option:rtg-2026:s-ir:aula-05:i5:b": {
            "label": "Decline and take the request to the supervisor",
            "explanation": "That's right. Each task belongs to whoever the facility authorizes for it, per protocol. Taking the request to your supervisor keeps things safe."
          },
          "option:rtg-2026:s-ir:aula-05:i5:c": {
            "label": "Inject slowly to reduce the risk",
            "explanation": "Going slowly doesn't change whose task it is. Check the lesson's limit again."
          },
          "option:rtg-2026:s-ir:aula-05:i5:d": {
            "label": "Cut the dose in half and inject it",
            "explanation": "Changing the dose is not your decision. Review what students don't do."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-05:fecho": {
        "kind": "presentation",
        "title": "Information Reaches Whoever Decides",
        "body": "You can now gather what the patient reports during prep, explain what the source says about contrast, and call the team when a new symptom appears. Choosing, administering, and managing a reaction are not part of your role.",
        "dialogue": {
          "lines": [
            {
              "text": "When the room is busy, the best student line is: this isn't mine to do, so I'll get the person whose job it is."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-06": {
      "step:rtg-2026:s-ir:aula-06:abertura": {
        "kind": "presentation",
        "title": "Protocols, Positioning, and Documentation",
        "body": "Put the phases of a safety checklist in order and stop at a laterality discrepancy without correcting records.",
        "dialogue": {
          "setting": "Control room, simulated scenario",
          "lines": [
            {
              "text": "The form came already filled out. Can we skip ahead? It's all written here; reading it out loud seems like a waste of time."
            },
            {
              "text": "I know plenty of experienced people who thought that on a busy day. Reading it is quick. The problem is the day nobody reads it."
            },
            {
              "text": "Fair enough. If the documents say different things, who should notice? And who resolves it?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-06:conceito": {
        "kind": "presentation",
        "title": "The Pause That Protects",
        "body": "The Royal College of Radiologists checklist has three phases: sign in, time out, and sign out. Each step takes under a minute; a participant reads it, and the team doesn't proceed until every item is resolved. The day starts with a team briefing and ends with a debriefing. Each facility adapts its checklist. Protocols are documented, reviewed, and known to the whole team, and procedures are recorded. Table position and patient side come from the order and the protocol: you check, you don't decide. Discrepancy: stop, describe, and report to the team. Don't photograph the screen: photos expose patient data, and the record belongs in the facility's system.",
        "keyPoints": [
          "Sign in, time out, and sign out: no moving on with an open item.",
          "Side always means the patient's side, as stated in the order.",
          "You don't correct records on your own."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the lesson on the vascular map, you read that the abdominal aorta lies to the left of the spine. Whose left?",
        "help": "What is the only reference that doesn't move around the room?",
        "feedback": {
          "correct": "That's right. Side always means the patient's side, and the same care applies to the order and the form.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the lesson on the vascular map, you read that the abdominal aorta lies to the left of the spine. Whose left?",
        "options": {
          "option:rtg-2026:s-ir:aula-06:i1:a": {
            "label": "The patient's",
            "explanation": "That's right. Side always means the patient's side, and the same care applies to the order and the form."
          },
          "option:rtg-2026:s-ir:aula-06:i1:b": {
            "label": "The person viewing the monitor",
            "explanation": "The person viewing the screen could be anywhere. Review whose side the lesson used."
          },
          "option:rtg-2026:s-ir:aula-06:i1:c": {
            "label": "The physician at the table",
            "explanation": "The physician's position changes from case to case. Check the reference used again."
          },
          "option:rtg-2026:s-ir:aula-06:i1:d": {
            "label": "The exam table's",
            "explanation": "The table has no anatomical side. Review who right and left belong to."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, arrange the moments of the source's safety checklist.",
        "help": "First, separate what happens once a day from what happens for each patient.",
        "feedback": {
          "correct": "That's right. The briefing opens the day, the three phases go with each patient, and the debriefing closes the learning.",
          "incorrect": "Review the concept. The three phases happen for each patient; the other two moments cover the whole day."
        },
        "prompt": "In the order taught in this lesson, arrange the moments of the source's safety checklist.",
        "items": {
          "item:rtg-2026:s-ir:aula-06:i2:3": "Time out",
          "item:rtg-2026:s-ir:aula-06:i2:1": "Team briefing before the day's schedule",
          "item:rtg-2026:s-ir:aula-06:i2:4": "Sign out",
          "item:rtg-2026:s-ir:aula-06:i2:2": "Sign in",
          "item:rtg-2026:s-ir:aula-06:i2:5": "Team debriefing at the end of the schedule"
        }
      },
      "interaction:rtg-2026:s-ir:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: While the simulated checklist is read, one item goes unanswered because nobody knows the information. According to the lesson's source, what does the team do?",
        "help": "What's the point of a pause if nothing changes after it?",
        "feedback": {
          "correct": "That's right. The team moves to the next phase only when each step has been resolved.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "While the simulated checklist is read, one item goes unanswered because nobody knows the information. According to the lesson's source, what does the team do?",
        "options": {
          "option:rtg-2026:s-ir:aula-06:i3:a": {
            "label": "Marks the item as done and moves on",
            "explanation": "Marking it without an answer hides the doubt. Check again what the source says about moving on."
          },
          "option:rtg-2026:s-ir:aula-06:i3:b": {
            "label": "Leaves the item for after the procedure",
            "explanation": "The checklist exists to answer before going ahead. Review the rule."
          },
          "option:rtg-2026:s-ir:aula-06:i3:c": {
            "label": "Doesn't proceed until it's resolved",
            "explanation": "That's right. The team moves to the next phase only when each step has been resolved."
          },
          "option:rtg-2026:s-ir:aula-06:i3:d": {
            "label": "Removes the item from the checklist",
            "explanation": "Adapting the checklist is a facility process, not an on-the-spot shortcut. Review the concept."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do at this point?",
        "help": "Which of the two is right? Can you know that on your own?",
        "feedback": {
          "correct": "That's right. Right patient and right site are the checklist's first standard. You describe the discrepancy, and the team resolves it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do at this point?",
        "context": "While setting up a simulated scenario, the fictional exam order indicates the patient's right side. The room form, filled out earlier, indicates the patient's left side. Everything else matches, and the team is almost ready to start.",
        "options": {
          "option:rtg-2026:s-ir:aula-06:i4:a": {
            "label": "Change the form to match the order",
            "explanation": "You'd be correcting a record on your own without knowing which document is right. Review who resolves it."
          },
          "option:rtg-2026:s-ir:aula-06:i4:b": {
            "label": "Stop and show both documents to the team",
            "explanation": "That's right. Right patient and right site are the checklist's first standard. You describe the discrepancy, and the team resolves it."
          },
          "option:rtg-2026:s-ir:aula-06:i4:c": {
            "label": "Ask the patient and record the answer",
            "explanation": "What the patient says helps the team, but it doesn't settle the discrepancy. Check again who to take it to."
          },
          "option:rtg-2026:s-ir:aula-06:i4:d": {
            "label": "Follow the order, since it's the physician's document",
            "explanation": "Choosing between the documents isn't your decision. Review the rule to stop."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which action follows what you studied?",
        "help": "Does a shortcut of yours fix a system problem?",
        "feedback": {
          "correct": "That's right. Don't photograph the screen: the photo exposes patient data, and the record is the one in the facility's system. The system failure goes to whoever is responsible for it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which action follows what you studied?",
        "context": "After a manikin training session, the simulation's archiving system goes down. A classmate suggests taking a photo of the screen with a phone and attaching it to the form so the record isn't missing, and says nobody will remember it later.",
        "options": {
          "option:rtg-2026:s-ir:aula-06:i5:a": {
            "label": "Take the photo and delete it after attaching it",
            "explanation": "Deleting it later doesn't undo what was done, and the photo already exposed patient data. Review what the lesson says about photographing the screen."
          },
          "option:rtg-2026:s-ir:aula-06:i5:b": {
            "label": "Copy the screen data from memory",
            "explanation": "Writing from memory introduces errors into the record. Check again who to take the problem to."
          },
          "option:rtg-2026:s-ir:aula-06:i5:c": {
            "label": "Discard the session and record nothing in the system",
            "explanation": "That keeps the failure hidden. Review what gets reported to the team."
          },
          "option:rtg-2026:s-ir:aula-06:i5:d": {
            "label": "Don't take the photo; report the failure to the team",
            "explanation": "That's right. Don't photograph the screen: the photo exposes patient data, and the record is the one in the facility's system. The system failure goes to whoever is responsible for it."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-06:fecho": {
        "kind": "presentation",
        "title": "Check Without Correcting",
        "body": "You can now order the moments of the safety checklist, explain why the team doesn't move on with an open item, and take any laterality discrepancy to the team. A record changes only at the hands of whoever is responsible for it.",
        "dialogue": {
          "lines": [
            {
              "text": "Notice that you don't need to be sure before you speak. Just say what you saw: that's what makes the pause work."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-07": {
      "step:rtg-2026:s-ir:aula-07:abertura": {
        "kind": "presentation",
        "title": "Processing, Quality, and Optimization",
        "body": "Name the dose indicators and optimization tools, and report a failed test.",
        "dialogue": {
          "setting": "Control room, quality control class",
          "lines": [
            {
              "text": "A number in Gy·cm² shows up on the control panel. If it goes up, should I worry? Should I say it's high?"
            },
            {
              "text": "Good question. Before reacting to any number, I ask myself two things: what does it measure, and who is responsible for it?"
            },
            {
              "text": "Then let's name it. What does this number measure, and what can't it tell you on its own?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-07:conceito": {
        "kind": "presentation",
        "title": "Read, Recognize, and Report",
        "body": "Optimization seeks the lowest exposure consistent with an adequate image. The operator uses the tools; you recognize them. Collimation reduces the irradiated area and scatter; magnification increases exposure and scatter; pulsed mode uses fewer frames and less beam-on time; low-dose mode uses less radiation. On the panel: reference air kerma, accumulated at a fixed point relative to the C-arm, and kerma-area product (KAP, or DAP), summed over the whole beam, in Gy·cm². Neither directly measures peak skin dose. You read and record them as the facility requires. The facility defines constancy tests: an image compared with the reference, within tolerance. Failed test: stop and report it.",
        "keyPoints": [
          "Indicators are vocabulary and records; assessment belongs to whoever is responsible.",
          "Cumulative fluoroscopy time alarm: tell the person in charge, don't reset it.",
          "Collimation reduces area and scatter; magnification increases scatter."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the imaging and equipment lesson, you saw the device that sounds the alarm in the suite. What does it add up?",
        "help": "Think about what the tube is doing while the time runs.",
        "feedback": {
          "correct": "That's right. It adds up fluoroscopy time. In this lesson, you'll name other values the equipment shows.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the imaging and equipment lesson, you saw the device that sounds the alarm in the suite. What does it add up?",
        "options": {
          "option:rtg-2026:s-ir:aula-07:i1:a": {
            "label": "Room cleaning time",
            "explanation": "Cleaning isn't tracked by this device. Review when the alarm sounds."
          },
          "option:rtg-2026:s-ir:aula-07:i1:b": {
            "label": "Fluoroscopy time",
            "explanation": "That's right. It adds up fluoroscopy time. In this lesson, you'll name other values the equipment shows."
          },
          "option:rtg-2026:s-ir:aula-07:i1:c": {
            "label": "Patient waiting time",
            "explanation": "The equipment doesn't measure waiting. Check again what the alarm indicates."
          },
          "option:rtg-2026:s-ir:aula-07:i1:d": {
            "label": "Dosimeter exchange time",
            "explanation": "Dosimeter exchange follows a different routine set by the facility. Review the device from the lesson."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each tool, used by the operator, to the effect described in the lesson's source.",
        "help": "Look for the tool that works the opposite way from the other three.",
        "feedback": {
          "correct": "That's right. Three tools reduce radiation, and one works the other way. The operator is the one who uses them.",
          "incorrect": "Review the direction of each effect. One tool increases exposure, and two reduce it in different ways."
        },
        "prompt": "Match each tool, used by the operator, to the effect described in the lesson's source.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-07:i2:1": {
            "left": "Collimation",
            "right": "Reduces the irradiated area and scatter"
          },
          "pair:rtg-2026:s-ir:aula-07:i2:2": {
            "left": "Magnification",
            "right": "Increases patient exposure and scatter"
          },
          "pair:rtg-2026:s-ir:aula-07:i2:3": {
            "left": "Pulsed mode",
            "right": "Fewer frames and less beam-on time"
          },
          "pair:rtg-2026:s-ir:aula-07:i2:4": {
            "left": "Low-dose mode",
            "right": "Less radiation when capturing images"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In class, the panel shows a value in Gy·cm². When you fill out your study sheet, what do you write that this term means?",
        "help": "The unit combines gray and area. What quantity brings the two together?",
        "feedback": {
          "correct": "That's right. It's the kerma-area product: it combines kerma over the entire beam area without telling you, on its own, the peak skin dose.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In class, the panel shows a value in Gy·cm². When you fill out your study sheet, what do you write that this term means?",
        "options": {
          "option:rtg-2026:s-ir:aula-07:i3:a": {
            "label": "Air kerma summed over the whole beam",
            "explanation": "That's right. It's the kerma-area product: it combines kerma over the entire beam area without telling you, on its own, the peak skin dose."
          },
          "option:rtg-2026:s-ir:aula-07:i3:b": {
            "label": "Cumulative fluoroscopy time for the exam",
            "explanation": "Time is shown in minutes. Check again what the unit Gy·cm² reveals."
          },
          "option:rtg-2026:s-ir:aula-07:i3:c": {
            "label": "Exact peak skin dose",
            "explanation": "Neither indicator measures that directly. Review the concept."
          },
          "option:rtg-2026:s-ir:aula-07:i3:d": {
            "label": "Number of frames per second",
            "explanation": "Frames don't use this unit. Review the panel terms."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is the right action for you?",
        "help": "Whose decision is it to use the equipment tomorrow?",
        "feedback": {
          "correct": "That's right. A failed test gets reported. If the measurement is out of tolerance, whoever is responsible for the facility decides whether use continues or is suspended.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is the right action for you?",
        "context": "In a quality control class, the periodic image of the test tool, taken with the same technique as the reference image, looks visibly worse than the reference. A classmate says it's the monitor, the equipment has been working fine, and there are procedures scheduled tomorrow.",
        "options": {
          "option:rtg-2026:s-ir:aula-07:i4:a": {
            "label": "Repeat with a different technique until it improves",
            "explanation": "Changing the technique ruins the comparison with the reference. Review how the test is done."
          },
          "option:rtg-2026:s-ir:aula-07:i4:b": {
            "label": "Save the old image in place of the new one",
            "explanation": "Swapping images falsifies the test record. The record stays as it came out; review who to report to."
          },
          "option:rtg-2026:s-ir:aula-07:i4:c": {
            "label": "Treat it as a pass, since the room works",
            "explanation": "The decision about use isn't yours or your classmate's. Check again what to do with the difference."
          },
          "option:rtg-2026:s-ir:aula-07:i4:d": {
            "label": "Stop the test and report what you saw to your supervisor",
            "explanation": "That's right. A failed test gets reported. If the measurement is out of tolerance, whoever is responsible for the facility decides whether use continues or is suspended."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do at this point?",
        "help": "Whose attention is this alarm trying to get?",
        "feedback": {
          "correct": "That's right. The alarm signals the end of the preset time, and the person running the procedure is responsible for it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do at this point?",
        "context": "During a supervised demonstration with a simulator, an audible alarm starts sounding in the room. You remember the unit has a cumulative fluoroscopy timer. The supervisor is turned away, talking with a group, and there's a reset button near you.",
        "options": {
          "option:rtg-2026:s-ir:aula-07:i5:a": {
            "label": "Press the button to stop the alarm",
            "explanation": "Resetting the timer is an operating task. Review whose control it is."
          },
          "option:rtg-2026:s-ir:aula-07:i5:b": {
            "label": "Wait for the alarm to stop on its own",
            "explanation": "Waiting doesn't alert the person running the procedure. Review what the alarm asks of you."
          },
          "option:rtg-2026:s-ir:aula-07:i5:c": {
            "label": "Tell the supervisor about the alarm",
            "explanation": "That's right. The alarm signals the end of the preset time, and the person running the procedure is responsible for it."
          },
          "option:rtg-2026:s-ir:aula-07:i5:d": {
            "label": "Leave the room without telling anyone",
            "explanation": "Leaving doesn't inform the person in charge. Review what the alarm is asking you to do."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-07:fecho": {
        "kind": "presentation",
        "title": "Recognize and Report",
        "body": "You can now explain the two dose indicators on the panel, recognize the optimization tools, and report a test that doesn't match. Judging the patient's dose and deciding about the equipment are up to whoever is responsible.",
        "dialogue": {
          "lines": [
            {
              "text": "A number on the panel isn't a scare: it's data to record correctly. And a bad test gets reported, even with a full schedule."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-08": {
      "step:rtg-2026:s-ir:aula-08:abertura": {
        "kind": "presentation",
        "title": "Integrated Technical Support",
        "body": "Prepare and check a simulated scenario in five steps and stop at any discrepancy.",
        "dialogue": {
          "setting": "Simulation suite, before the final scenario",
          "lines": [
            {
              "text": "Today you're the ones setting up the simulation suite. I'll observe. I won't remind you of anything, and neither will the manikin."
            },
            {
              "text": "Oh no. Order, room, apron, checklist... Where do I start? I feel like I'm going to forget something."
            },
            {
              "text": "Good question. If you find a problem at the second step, what happens to the steps after it?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-08:conceito": {
        "kind": "presentation",
        "title": "Five Steps and a Brake",
        "body": "In this simulated scenario, follow five steps in the order taught here. First, check the order and form: patient, site, and side. Next, the room and supplies: signage, checklist, and expiration dates. Then your own protection: protective equipment and dosimeter. During the time out, follow the checklist and speak up if an item stays open. At the end, record what the facility requires. Any discrepancy stops the sequence: stop, describe it, and report it to the team. Simulation trains your eye and your communication. It doesn't authorize you to perform invasive procedures, operate fluoroscopy on your own, choose technique, or correct records by yourself.",
        "keyPoints": [
          "Order, room, protection, time out, and record: the order for this scenario.",
          "A discrepancy stops the sequence.",
          "Simulation doesn't prove you can perform tasks on your own."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the protocols lesson, you saw the checklist phases for each patient. Which option lists all three in order?",
        "help": "Think about what happens with each patient over the course of the procedure.",
        "feedback": {
          "correct": "That's right. That's the source's sequence. Each facility adapts its own, and today it's part of your scenario.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the protocols lesson, you saw the checklist phases for each patient. Which option lists all three in order?",
        "options": {
          "option:rtg-2026:s-ir:aula-08:i1:a": {
            "label": "Sign out, sign in, and time out",
            "explanation": "Sign out doesn't open the sequence. Review the order from the protocols lesson."
          },
          "option:rtg-2026:s-ir:aula-08:i1:b": {
            "label": "Time out, sign out, and sign in",
            "explanation": "Sign in doesn't come last. Check the sequence again."
          },
          "option:rtg-2026:s-ir:aula-08:i1:c": {
            "label": "Sign in, time out, and sign out",
            "explanation": "That's right. That's the source's sequence. Each facility adapts its own, and today it's part of your scenario."
          },
          "option:rtg-2026:s-ir:aula-08:i1:d": {
            "label": "Sign in, sign out, and time out",
            "explanation": "The time out doesn't come after sign out. Review the order."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, arrange the steps for setting up and checking the simulated scenario.",
        "help": "Without knowing who the patient is, does it make sense to prepare the room?",
        "feedback": {
          "correct": "That's right. From the order to the record, with a brake at any step where something doesn't match.",
          "incorrect": "Review the concept. Paperwork comes first, then the environment, then you, then the team, and last the record."
        },
        "prompt": "In the order taught in this lesson, arrange the steps for setting up and checking the simulated scenario.",
        "items": {
          "item:rtg-2026:s-ir:aula-08:i2:2": "Check the room and supplies: signage, checklist, and expiration dates",
          "item:rtg-2026:s-ir:aula-08:i2:4": "Follow the time out and speak up if an item stays open",
          "item:rtg-2026:s-ir:aula-08:i2:1": "Check the order and form: patient, site, and side",
          "item:rtg-2026:s-ir:aula-08:i2:3": "Check your own protection and dosimeter",
          "item:rtg-2026:s-ir:aula-08:i2:5": "Record what the facility requires"
        }
      },
      "interaction:rtg-2026:s-ir:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each scenario item to where you check it.",
        "help": "Start with what's written in a medical document.",
        "feedback": {
          "correct": "That's right. Each check has its proper place, so you don't rely on memory alone.",
          "incorrect": "Review the earlier lessons. Each item has its own document or signal."
        },
        "prompt": "Match each scenario item to where you check it.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-08:i3:1": {
            "left": "Patient, site, and side",
            "right": "Scenario order and form"
          },
          "pair:rtg-2026:s-ir:aula-08:i3:2": {
            "left": "Access to the room",
            "right": "Warning light and signage on the door"
          },
          "pair:rtg-2026:s-ir:aula-08:i3:3": {
            "left": "Apron and thyroid shield",
            "right": "Integrity inspection record"
          },
          "pair:rtg-2026:s-ir:aula-08:i3:4": {
            "left": "Time and dose indicators",
            "right": "Equipment control panel"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do at this point?",
        "help": "What's the point of the time out if nobody can speak up during it?",
        "feedback": {
          "correct": "That's right. You say what you saw, and the team checks. The time out only protects when someone speaks up.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do at this point?",
        "context": "In the final scenario, during the time out, nobody confirms the patient's side. Caio, playing a coworker, says, \"Come on, we've done this case ten times and everyone's in a hurry.\" You noticed the item is still open, but you're the newest student in the group.",
        "options": {
          "option:rtg-2026:s-ir:aula-08:i4:a": {
            "label": "Confirm out loud the side you think is right",
            "explanation": "Confirming based on a guess makes something look resolved when it isn't. Review how the time out works."
          },
          "option:rtg-2026:s-ir:aula-08:i4:b": {
            "label": "Stay quiet, since the experienced people already know",
            "explanation": "The checklist source values whoever speaks up, whoever they are. Check again what to do with an open item."
          },
          "option:rtg-2026:s-ir:aula-08:i4:c": {
            "label": "Check off the item on the form to avoid delays",
            "explanation": "Checking it off without verifying changes the record and leaves the doubt. Review the rule."
          },
          "option:rtg-2026:s-ir:aula-08:i4:d": {
            "label": "Say the side is still open and ask for a check",
            "explanation": "That's right. You say what you saw, and the team checks. The time out only protects when someone speaks up."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is the right reasoning?",
        "help": "Who defines a facility's protocol?",
        "feedback": {
          "correct": "That's right. Checklists can be adapted locally, and the team should follow the facility's own protocols.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is the right reasoning?",
        "context": "On your first day at another facility, you notice their safety checklist has different items and phase names from the ones you studied. A coworker who is also new wants to use the checklist you both learned in school so as not to confuse the team.",
        "options": {
          "option:rtg-2026:s-ir:aula-08:i5:a": {
            "label": "Follow their protocol and ask your questions",
            "explanation": "That's right. Checklists can be adapted locally, and the team should follow the facility's own protocols."
          },
          "option:rtg-2026:s-ir:aula-08:i5:b": {
            "label": "Use the school's, since it's more complete",
            "explanation": "Switching on your own puts you out of step with the team. Review whose protocol it is."
          },
          "option:rtg-2026:s-ir:aula-08:i5:c": {
            "label": "Fix the facility's checklist before starting",
            "explanation": "Changing a facility document isn't your role. Check again how a checklist gets adapted."
          },
          "option:rtg-2026:s-ir:aula-08:i5:d": {
            "label": "Ignore checklists, since they're all different",
            "explanation": "The differences between checklists don't reduce their value. Review what verification is for."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-08:fecho": {
        "kind": "presentation",
        "title": "Prepare, Check, Escalate",
        "body": "You can now prepare and check a simulated scenario in five steps, recognize discrepancies, and take them to the team. Practice trains your eye and communication without proving that you can perform invasive procedures or operate equipment on your own.",
        "dialogue": {
          "lines": [
            {
              "text": "That was a good scenario. When in doubt, you stopped and spoke up, and that's what I'm here to observe."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-ir:aula-01:c1": {
      "prompt": "Heading toward the thigh, the external iliac artery continues as which artery?",
      "options": {
        "option:rtg-2026:s-ir:aula-01:c1:a": "Brachial artery",
        "option:rtg-2026:s-ir:aula-01:c1:b": "Radial artery",
        "option:rtg-2026:s-ir:aula-01:c1:c": "Femoral artery",
        "option:rtg-2026:s-ir:aula-01:c1:d": "Axillary artery"
      },
      "feedback": {
        "correct": "That's right. Once it passes through the body wall, the external iliac becomes the femoral artery.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-01:c2": {
      "prompt": "According to the lesson, at about what level does the aorta divide into the common iliac arteries?",
      "options": {
        "option:rtg-2026:s-ir:aula-01:c2:a": "Near the L4 vertebra",
        "option:rtg-2026:s-ir:aula-01:c2:b": "Right after the aortic arch",
        "option:rtg-2026:s-ir:aula-01:c2:c": "Next to the inguinal ligament",
        "option:rtg-2026:s-ir:aula-01:c2:d": "Where it passes the diaphragm"
      },
      "feedback": {
        "correct": "That's right. Near L4, the abdominal aorta ends and divides into two common iliac arteries.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-02:c1": {
      "prompt": "During angiography, the team wants to record the sequence at a higher dose rate than fluoroscopy. According to the lesson, which mode does this?",
      "options": {
        "option:rtg-2026:s-ir:aula-02:c1:a": "Table height adjustment mode",
        "option:rtg-2026:s-ir:aula-02:c1:b": "Video monitor standby mode",
        "option:rtg-2026:s-ir:aula-02:c1:c": "Equipment transport mode",
        "option:rtg-2026:s-ir:aula-02:c1:d": "Image acquisition mode"
      },
      "feedback": {
        "correct": "That's right. Image acquisition mode records the sequence at a higher dose rate than fluoroscopy.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-02:c2": {
      "prompt": "During a fluoroscopy demonstration, an audible alarm sounds in the room. According to the lesson's source, what does this alarm indicate?",
      "options": {
        "option:rtg-2026:s-ir:aula-02:c2:a": "Imaging system failure",
        "option:rtg-2026:s-ir:aula-02:c2:b": "End of the interval",
        "option:rtg-2026:s-ir:aula-02:c2:c": "Someone entering the room",
        "option:rtg-2026:s-ir:aula-02:c2:d": "Contrast running low"
      },
      "feedback": {
        "correct": "That's right. The timer adds up fluoroscopy time and signals when the preset interval ends.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-03:c1": {
      "prompt": "The scenario list mentions an item that goes in collapsed on a catheter and then expands against the vessel wall. What item is it?",
      "options": {
        "option:rtg-2026:s-ir:aula-03:c1:a": "The stent",
        "option:rtg-2026:s-ir:aula-03:c1:b": "The sheath",
        "option:rtg-2026:s-ir:aula-03:c1:c": "The guidewire",
        "option:rtg-2026:s-ir:aula-03:c1:d": "The shield"
      },
      "feedback": {
        "correct": "That's right. A stent is a mesh that arrives collapsed and then expands.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-03:c2": {
      "prompt": "According to the lesson, which of these devices in the suite protects the team's eyes and thyroid without blocking their view of the patient?",
      "options": {
        "option:rtg-2026:s-ir:aula-03:c2:a": "Vital signs monitor",
        "option:rtg-2026:s-ir:aula-03:c2:b": "Ordinary fabric curtain",
        "option:rtg-2026:s-ir:aula-03:c2:c": "Ceiling-suspended shield",
        "option:rtg-2026:s-ir:aula-03:c2:d": "Table with the patient lying on it"
      },
      "feedback": {
        "correct": "That's right. The ceiling-suspended shield protects the eyes and thyroid while keeping the patient in view.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-04:c1": {
      "prompt": "According to the lesson's source, how does the facility periodically confirm that a protective apron still protects?",
      "options": {
        "option:rtg-2026:s-ir:aula-04:c1:a": "By the color and age of the fabric",
        "option:rtg-2026:s-ir:aula-04:c1:b": "By periodic imaging of the apron",
        "option:rtg-2026:s-ir:aula-04:c1:c": "Only when a tear becomes visible",
        "option:rtg-2026:s-ir:aula-04:c1:d": "By asking whoever wore it on shift"
      },
      "feedback": {
        "correct": "That's right. Periodic checks with fluoroscopy or radiography confirm the integrity of the shielding.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-04:c2": {
      "prompt": "In a simulated scenario, a classmate reports a suspected accidental exposure. What is the right action?",
      "options": {
        "option:rtg-2026:s-ir:aula-04:c2:a": "Wait for the routine dosimeter exchange",
        "option:rtg-2026:s-ir:aula-04:c2:b": "Pass the dosimeter to another team member",
        "option:rtg-2026:s-ir:aula-04:c2:c": "Reset the dosimeter in the room",
        "option:rtg-2026:s-ir:aula-04:c2:d": "Notify the radiation safety officer"
      },
      "feedback": {
        "correct": "That's right. The suspicion is reported right away so the radiation safety officer can investigate and decide next steps, including reading the dosimeter.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-05:c1": {
      "prompt": "In a study group, Duda asks what the lesson's source mentions as a sensation people feel when they receive iodinated contrast. What do you say?",
      "options": {
        "option:rtg-2026:s-ir:aula-05:c1:a": "Drowsiness for several days",
        "option:rtg-2026:s-ir:aula-05:c1:b": "Intense cold all over the body",
        "option:rtg-2026:s-ir:aula-05:c1:c": "Warmth and a metallic taste",
        "option:rtg-2026:s-ir:aula-05:c1:d": "Temporary loss of vision"
      },
      "feedback": {
        "correct": "That's right. The source mentions warmth and a metallic taste for a few minutes. If another symptom appears, call the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-05:c2": {
      "prompt": "Which set contains what RadiologyInfo asks patients to report during prep for a contrast exam?",
      "options": {
        "option:rtg-2026:s-ir:aula-05:c2:a": "Medications, allergies, illnesses, and possible pregnancy",
        "option:rtg-2026:s-ir:aula-05:c2:b": "Occupation, address, insurance, weight, and height",
        "option:rtg-2026:s-ir:aula-05:c2:c": "Only food allergies, and nothing else",
        "option:rtg-2026:s-ir:aula-05:c2:d": "Only the result of the last imaging exam"
      },
      "feedback": {
        "correct": "That's right. This information helps the team prepare the procedure safely.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-06:c1": {
      "prompt": "While checking the simulated form, you notice the name is spelled differently from the order. What do you do?",
      "options": {
        "option:rtg-2026:s-ir:aula-06:c1:a": "Correct the name on the form to save time",
        "option:rtg-2026:s-ir:aula-06:c1:b": "Assume it's a typo and move on",
        "option:rtg-2026:s-ir:aula-06:c1:c": "Cross out both names and leave it blank",
        "option:rtg-2026:s-ir:aula-06:c1:d": "Stop and describe the difference to the team"
      },
      "feedback": {
        "correct": "That's right. A patient identity discrepancy goes to the team, and the record stays as it is until someone responsible resolves it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-06:c2": {
      "prompt": "According to the lesson's source, how does the facility maintain its protocols and procedures?",
      "options": {
        "option:rtg-2026:s-ir:aula-06:c2:a": "Kept by the person in charge, strictly confidential",
        "option:rtg-2026:s-ir:aula-06:c2:b": "Documented and reviewed periodically",
        "option:rtg-2026:s-ir:aula-06:c2:c": "Only agreed on verbally among coworkers",
        "option:rtg-2026:s-ir:aula-06:c2:d": "Written only in the manufacturer's language"
      },
      "feedback": {
        "correct": "That's right. Documenting and reviewing keeps the protocol current, and the team needs to know it to follow it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-07:c1": {
      "prompt": "Where is the panel's reference air kerma accumulated?",
      "options": {
        "option:rtg-2026:s-ir:aula-07:c1:a": "At a fixed point relative to the C-arm",
        "option:rtg-2026:s-ir:aula-07:c1:b": "On the patient's skin, at the peak point",
        "option:rtg-2026:s-ir:aula-07:c1:c": "On the operator's dosimeter",
        "option:rtg-2026:s-ir:aula-07:c1:d": "On the table, just below the patient"
      },
      "feedback": {
        "correct": "That's right. The reference point is defined by the C-arm geometry, not by the patient's body.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-07:c2": {
      "prompt": "At the end of the simulated scenario, the panel shows reference air kerma and kerma-area product. What is your part?",
      "options": {
        "option:rtg-2026:s-ir:aula-07:c2:a": "Calculate the maximum skin dose",
        "option:rtg-2026:s-ir:aula-07:c2:b": "Tell the patient whether it was safe",
        "option:rtg-2026:s-ir:aula-07:c2:c": "Record them as the facility requires",
        "option:rtg-2026:s-ir:aula-07:c2:d": "Round them down to lower values"
      },
      "feedback": {
        "correct": "That's right. You read and record them as required, and the assessment stays with whoever is responsible.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-08:c1": {
      "prompt": "While setting up the simulated scenario, which of these findings requires you to stop the sequence and take it to the team?",
      "options": {
        "option:rtg-2026:s-ir:aula-08:c1:a": "The simulator's panel is turned on",
        "option:rtg-2026:s-ir:aula-08:c1:b": "The name on the form differs from the order",
        "option:rtg-2026:s-ir:aula-08:c1:c": "The checklist has more than five items",
        "option:rtg-2026:s-ir:aula-08:c1:d": "The apron is on the department's rack"
      },
      "feedback": {
        "correct": "That's right. An identity discrepancy stops the sequence and goes to the team, with the documents left as they are.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-08:c2": {
      "prompt": "At the end of the unit, a classmate says that after this scenario, they'll be able to perform a vascular puncture on their own during their rotation. How do you respond based on the lesson?",
      "options": {
        "option:rtg-2026:s-ir:aula-08:c2:a": "Yes, if it went well on the manikin",
        "option:rtg-2026:s-ir:aula-08:c2:b": "Yes, if a classmate is in the room",
        "option:rtg-2026:s-ir:aula-08:c2:c": "Yes, as long as they record everything",
        "option:rtg-2026:s-ir:aula-08:c2:d": "No: simulation doesn't authorize that"
      },
      "feedback": {
        "correct": "That's right. Simulation trains your eye and communication; the invasive procedure belongs to whoever is qualified for it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-ir:aula-01": {
      "hook": "Finish the thought: in the upper limb, the path runs from the subclavian to the axillary and then to the brachial, which divides into…",
      "guided": {
        "prompt": "The brachial artery divides into which arteries?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:rg:a": "Axillary and subclavian",
          "option:rtg-2026:s-ir:aula-01:rg:b": "Radial and ulnar",
          "option:rtg-2026:s-ir:aula-01:rg:c": "Femoral and popliteal",
          "option:rtg-2026:s-ir:aula-01:rg:d": "Internal and external iliac"
        },
        "feedback": {
          "correct": "That's right. The brachial divides and continues through the forearm as the radial and ulnar arteries.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a group study session at the model, a classmate asks which bone the lesson relates to the common femoral artery. What do you say?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:rt:a": "The tibia, below the knee",
          "option:rtg-2026:s-ir:aula-01:rt:b": "The L4 vertebra, behind the aorta",
          "option:rtg-2026:s-ir:aula-01:rt:c": "The radius, in the forearm",
          "option:rtg-2026:s-ir:aula-01:rt:d": "The femoral head, in the groin"
        },
        "feedback": {
          "correct": "That's right. The lesson says the common femoral can be compressed against the femoral head.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-02": {
      "hook": "Finish the thought: fluoroscopy equipment displays the kerma-area product, the cumulative reference air kerma, and…",
      "guided": {
        "prompt": "Besides the kerma-area product and cumulative reference air kerma, what does fluoroscopy equipment display?",
        "options": {
          "option:rtg-2026:s-ir:aula-02:rg:a": "The patient's weight and height",
          "option:rtg-2026:s-ir:aula-02:rg:b": "The expiration date of the contrast",
          "option:rtg-2026:s-ir:aula-02:rg:c": "Voltage, current, and time",
          "option:rtg-2026:s-ir:aula-02:rg:d": "Room temperature and humidity"
        },
        "feedback": {
          "correct": "That's right. Voltage, current, and time, along with the kerma-area product and cumulative air kerma, are what the equipment displays.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At a team meeting, a nurse explains to the class which tool lets you follow the catheter's progress live. What tool is it?",
        "options": {
          "option:rtg-2026:s-ir:aula-02:rt:a": "Fluoroscopy, as live video",
          "option:rtg-2026:s-ir:aula-02:rt:b": "A recorded still image",
          "option:rtg-2026:s-ir:aula-02:rt:c": "The radiologist's report",
          "option:rtg-2026:s-ir:aula-02:rt:d": "The light at the door"
        },
        "feedback": {
          "correct": "That's right. Fluoroscopy converts x-rays into video, and that video guides the procedure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-03": {
      "hook": "Finish the thought: the tube placed in the access artery, for example the femoral, is called…",
      "guided": {
        "prompt": "Which device is the tube placed in the access artery?",
        "options": {
          "option:rtg-2026:s-ir:aula-03:rg:a": "The mesh stent",
          "option:rtg-2026:s-ir:aula-03:rg:b": "The closure device",
          "option:rtg-2026:s-ir:aula-03:rg:c": "The lead apron",
          "option:rtg-2026:s-ir:aula-03:rg:d": "The vascular sheath"
        },
        "feedback": {
          "correct": "That's right. The sheath is the tube placed in the access artery.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a simulated inspection, you notice the suite entrance has no controlled area signage at all. Which rule from the lesson applies to what you'll describe to the team?",
        "options": {
          "option:rtg-2026:s-ir:aula-03:rt:a": "A room with no sign on the door is acceptable",
          "option:rtg-2026:s-ir:aula-03:rt:b": "The entrance must have clear signage",
          "option:rtg-2026:s-ir:aula-03:rt:c": "Just close the door and say nothing",
          "option:rtg-2026:s-ir:aula-03:rt:d": "You should put up a sign on your own"
        },
        "feedback": {
          "correct": "That's right. You describe what you saw, and the team resolves it. Putting up a sign isn't your decision.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-04": {
      "hook": "Finish the thought: if you're unsure about the sterile field, the lesson's action is to…",
      "guided": {
        "prompt": "In the simulation, you don't know whether you touched the sterile field. What is the right action?",
        "options": {
          "option:rtg-2026:s-ir:aula-04:rg:a": "Carefully straighten the field",
          "option:rtg-2026:s-ir:aula-04:rg:b": "Watch whether anyone noticed",
          "option:rtg-2026:s-ir:aula-04:rg:c": "Stop and tell the team",
          "option:rtg-2026:s-ir:aula-04:rg:d": "Wash your hands and continue"
        },
        "feedback": {
          "correct": "That's right. You stop and report, and the team decides what to do with the field.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "While putting together a training kit, an unidentified liquid splashes on your forearm. The label is unreadable, and no one in the group knows what it is. What do you do?",
        "options": {
          "option:rtg-2026:s-ir:aula-04:rt:a": "Stop and report it to the team",
          "option:rtg-2026:s-ir:aula-04:rt:b": "Finish the kit and check later",
          "option:rtg-2026:s-ir:aula-04:rt:c": "Throw the bottle away without a word",
          "option:rtg-2026:s-ir:aula-04:rt:d": "Decide on your own it's just water"
        },
        "feedback": {
          "correct": "That's right. When you suspect contamination, you stop, don't touch anything, and tell the team; facility protocol defines the cleanup.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-05": {
      "hook": "Finish the thought: after contrast, any new symptom the patient reports should go to…",
      "guided": {
        "prompt": "The simulated patient reports new itching after contrast. Where does this information go?",
        "options": {
          "option:rtg-2026:s-ir:aula-05:rg:a": "To the end of your rotation report",
          "option:rtg-2026:s-ir:aula-05:rg:b": "To your own decision about the case",
          "option:rtg-2026:s-ir:aula-05:rg:c": "To the family member in the waiting room",
          "option:rtg-2026:s-ir:aula-05:rg:d": "To the team, at that very moment"
        },
        "feedback": {
          "correct": "That's right. The information goes immediately to the people managing the situation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulated phone call, a fictional patient tells the front desk that a red rash appeared on their skin a day after their contrast exam. The receptionist asks you what to tell them. What do you do?",
        "options": {
          "option:rtg-2026:s-ir:aula-05:rt:a": "Say it's normal and they can wait",
          "option:rtg-2026:s-ir:aula-05:rt:b": "Take the report to the team for guidance",
          "option:rtg-2026:s-ir:aula-05:rt:c": "Recommend an ointment that worked for you",
          "option:rtg-2026:s-ir:aula-05:rt:d": "Say it has nothing to do with the contrast"
        },
        "feedback": {
          "correct": "That's right. A rash can appear hours or days later, and guidance comes from the person responsible on the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-06": {
      "hook": "Finish the thought: for each patient, the three phases of the source's checklist are sign in, time out, and…",
      "guided": {
        "prompt": "What is the third phase of the source checklist taught in this lesson?",
        "options": {
          "option:rtg-2026:s-ir:aula-06:rg:a": "Sign out",
          "option:rtg-2026:s-ir:aula-06:rg:b": "Report",
          "option:rtg-2026:s-ir:aula-06:rg:c": "Discharge",
          "option:rtg-2026:s-ir:aula-06:rg:d": "Testing"
        },
        "feedback": {
          "correct": "That's right. Sign in, time out, and sign out are the three phases for each patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At another facility, during an observation, a newly hired imaging professional asks who may read the checklist aloud. According to the lesson's source, what is the answer?",
        "options": {
          "option:rtg-2026:s-ir:aula-06:rt:a": "Only the physician performing it",
          "option:rtg-2026:s-ir:aula-06:rt:b": "Only the department head on site",
          "option:rtg-2026:s-ir:aula-06:rt:c": "Anyone taking part in the procedure",
          "option:rtg-2026:s-ir:aula-06:rt:d": "Only someone outside the room"
        },
        "feedback": {
          "correct": "That's right. It's often the radiology nursing staff, but it can be anyone taking part.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-07": {
      "hook": "Finish the thought: when the operator collimates the beam, the irradiated area and scatter…",
      "guided": {
        "prompt": "According to the lesson's source, what does collimation do to the irradiated area and to scatter?",
        "options": {
          "option:rtg-2026:s-ir:aula-07:rg:a": "Increases both",
          "option:rtg-2026:s-ir:aula-07:rg:b": "Reduces both",
          "option:rtg-2026:s-ir:aula-07:rg:c": "Changes neither",
          "option:rtg-2026:s-ir:aula-07:rg:d": "Only increases the area"
        },
        "feedback": {
          "correct": "That's right. With less area irradiated, there's less scatter.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a study group, a classmate says, \"With the kerma-area product, I know the exact peak skin dose.\" How do you respond based on the lesson?",
        "options": {
          "option:rtg-2026:s-ir:aula-07:rt:a": "They're right: it's a direct measure",
          "option:rtg-2026:s-ir:aula-07:rt:b": "They're right, but only in adults",
          "option:rtg-2026:s-ir:aula-07:rt:c": "They're wrong: it only measures time",
          "option:rtg-2026:s-ir:aula-07:rt:d": "They're wrong: it doesn't measure the peak"
        },
        "feedback": {
          "correct": "That's right. The source says peak skin dose can't be calculated directly from this value.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-08": {
      "hook": "Finish the thought: the first step of the scenario is to check the order and form, looking at patient, site, and…",
      "guided": {
        "prompt": "What's missing from the first-step check: patient, site, and what else?",
        "options": {
          "option:rtg-2026:s-ir:aula-08:rg:a": "Manufacturer",
          "option:rtg-2026:s-ir:aula-08:rg:b": "Dosimeter",
          "option:rtg-2026:s-ir:aula-08:rg:c": "Side",
          "option:rtg-2026:s-ir:aula-08:rg:d": "Schedule"
        },
        "feedback": {
          "correct": "That's right. Patient, site, and the patient's side come from the order and form.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a training session with another group, the apron set aside for you has no up-to-date integrity inspection record and has a tear near the collar. What do you do?",
        "options": {
          "option:rtg-2026:s-ir:aula-08:rt:a": "Don't use it; report the findings to the team",
          "option:rtg-2026:s-ir:aula-08:rt:b": "Use it anyway, since it's only training",
          "option:rtg-2026:s-ir:aula-08:rt:c": "Tape the tear and use it as usual",
          "option:rtg-2026:s-ir:aula-08:rt:d": "Update the record date with your own pen"
        },
        "feedback": {
          "correct": "That's right. You preserve the finding and take it to the team. Deciding what happens to the apron and what to do next isn't up to you.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
