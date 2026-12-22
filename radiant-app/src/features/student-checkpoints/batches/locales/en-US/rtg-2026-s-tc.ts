// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_TC_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-tc",
  "unitId": "unit:rtg-2026:s-tc",
  "contentVersion": "rtg-2026-s-tc-v1",
  "locale": "en-US",
  "materialSha256": "1b764637597dbd290a37480155c78f7f98d0911862641855816307d77f4ab7cf",
  "presentation": {
    "title": "Computed Tomography Deep Dive",
    "description": "Deepen CT in supervised simulation: instrumentation, parameters, reconstruction, prep, artifacts, and comparing described series. Does not prove live operation.",
    "unitTitle": "Computed Tomography Deep Dive",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Computed Tomography Deep Dive."
    }
  },
  "activities": {
    "activity:rtg-2026:s-tc:aula-01": {
      "step:rtg-2026:s-tc:aula-01:abertura": {
        "kind": "presentation",
        "title": "Cross-Sectional Review and Safety",
        "body": "Today you will verify side, plane, and HU values on a series and know what to report to the team before moving on.",
        "dialogue": {
          "setting": "Simulated CT lab, start of shift",
          "lines": [
            {
              "text": "Caio, it has been a while since I looked at CT. I open a series and immediately forget which side I am looking at."
            },
            {
              "text": "Totally normal. Before anything detailed, I reset to the basics: side, plane, and number. And the room has its own rules."
            },
            {
              "text": "If one of those checks does not add up, what comes first: fixing it or telling someone?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-01:conceito": {
        "kind": "presentation",
        "title": "Side, plane, number, and room rules",
        "body": "Side: the viewer stands at the foot of the table, so the patient's right appears on the left of the screen. Plane: coronal and sagittal planes come from axial data, with no new exposure. Number: lung is -950 to -650 HU, fat near -100, soft tissue 25 to 50 by organ, and bone hundreds of HU or more. Room rules: one patient at a time; a companion stays only if essential, as a willing, briefed, shielded, nonpregnant adult; avoid a child if another adult can help; report possible pregnancy first. If something is off: stop, describe without interpreting, alert the team, and follow their guidance.",
        "keyPoints": [
          "The patient's right side appears on the left of the screen.",
          "Coronal and sagittal planes come from axial data, with no new exposure.",
          "Something is off: stop, describe, alert the team, and follow guidance."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M10 you learned the axial series convention. With the viewer at the foot of the table, where does the patient's right side appear?",
        "help": "Picture yourself standing at the foot of the table, facing someone lying supine.",
        "feedback": {
          "correct": "Right. The viewer looks from the feet toward the head, so the patient's right side sits on the viewer's left.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M10 you learned the axial series convention. With the viewer at the foot of the table, where does the patient's right side appear?",
        "options": {
          "option:rtg-2026:s-tc:aula-01:i1:a": {
            "label": "On the right of the screen",
            "explanation": "That goes against the convention. Remember: the viewer looks from the foot of the table, facing the patient."
          },
          "option:rtg-2026:s-tc:aula-01:i1:b": {
            "label": "On the left of the screen",
            "explanation": "Right. The viewer looks from the feet toward the head, so the patient's right side sits on the viewer's left."
          },
          "option:rtg-2026:s-tc:aula-01:i1:c": {
            "label": "At the top of the screen",
            "explanation": "Patient laterality is not read at the top of the screen. Check the left and right edges instead."
          },
          "option:rtg-2026:s-tc:aula-01:i1:d": {
            "label": "At the bottom of the screen",
            "explanation": "The question asks about right and left, which are read along the side edges, not at the bottom."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: You are checking reference values on a noncontrast training series. Match each material to the value taught in this lesson.",
        "help": "Start with the two ends of the scale: the most air-filled material and the densest one.",
        "feedback": {
          "correct": "Scale refreshed: lung well below zero, fat just below zero, soft tissue slightly above, and bone far above.",
          "incorrect": "Review the order on the scale: materials with more air fall further below zero, and denser materials sit higher."
        },
        "prompt": "You are checking reference values on a noncontrast training series. Match each material to the value taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-01:i2:1": {
            "left": "Lung",
            "right": "Between -950 and -650 HU"
          },
          "pair:rtg-2026:s-tc:aula-01:i2:2": {
            "left": "Fat",
            "right": "Near -100 HU"
          },
          "pair:rtg-2026:s-tc:aula-01:i2:3": {
            "left": "Soft tissue",
            "right": "Between 25 and 50 HU"
          },
          "pair:rtg-2026:s-tc:aula-01:i2:4": {
            "left": "Bone",
            "right": "Hundreds of HU or more"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: A check does not match at the training workstation. Put the actions in the order taught in this lesson.",
        "help": "Think about what stops an error from spreading and what the team needs before they can help.",
        "feedback": {
          "correct": "That is the sequence: stop first, describe without interpreting, bring it to the team, and move forward only with guidance.",
          "incorrect": "Check again: nothing moves ahead before stopping, and proceeding is always the last step, after receiving guidance."
        },
        "prompt": "A check does not match at the training workstation. Put the actions in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-tc:aula-01:i3:3": "Bring the description to the team",
          "item:rtg-2026:s-tc:aula-01:i3:2": "Describe what you saw, without interpreting",
          "item:rtg-2026:s-tc:aula-01:i3:1": "Stop what you were doing",
          "item:rtg-2026:s-tc:aula-01:i3:4": "Proceed only with the guidance received"
        }
      },
      "interaction:rtg-2026:s-tc:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do now?",
        "help": "What does the room rule require for possible pregnancy, and who needs to hear it?",
        "feedback": {
          "correct": "Right. Possible pregnancy must be reported before the exam. The team evaluates it, and you make sure the information reaches them.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do now?",
        "context": "In simulation, mock patient Ms. Marta is already on the table and says: \"My period is late. Could that be a problem?\" The mock chart does not list this information, and the exam is ready on the console.",
        "options": {
          "option:rtg-2026:s-tc:aula-01:i4:a": {
            "label": "Proceed, since the exam order already authorized the scan",
            "explanation": "The order was written without this information. Follow the room rule: possible pregnancy must reach the team before scanning."
          },
          "option:rtg-2026:s-tc:aula-01:i4:b": {
            "label": "Tell her CT dose is low and continue prepping the exam",
            "explanation": "Reassuring her with a risk judgment is not your role. Pause and bring what she said to the team who can evaluate it."
          },
          "option:rtg-2026:s-tc:aula-01:i4:c": {
            "label": "Cancel the exam and ask her to come back another day",
            "explanation": "Canceling is also deciding on your own. Revisit your role: pause and notify the team."
          },
          "option:rtg-2026:s-tc:aula-01:i4:d": {
            "label": "Pause prep and alert the team before any exposure",
            "explanation": "Right. Possible pregnancy must be reported before the exam. The team evaluates it, and you make sure the information reaches them."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this series?",
        "help": "Compare the letters against the axial convention and think about who can verify the discrepancy.",
        "feedback": {
          "correct": "Right. The markers go against the convention, and patient laterality is at stake. You describe it; the team verifies.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this series?",
        "context": "At the training workstation, an axial shoulder series shows the letter L on the left of the screen and R on the right. R marks the patient's right side; L marks the left. The mock order requests the patient's left shoulder, and the series is ready to archive.",
        "options": {
          "option:rtg-2026:s-tc:aula-01:i5:a": {
            "label": "Describe the reversed letters to the team and wait before archiving",
            "explanation": "Right. The markers go against the convention, and patient laterality is at stake. You describe it; the team verifies."
          },
          "option:rtg-2026:s-tc:aula-01:i5:b": {
            "label": "Flip the image on the workstation and archive the corrected series",
            "explanation": "Flipping it yourself can create a side error instead of fixing one. Stop and bring the discrepancy to the team."
          },
          "option:rtg-2026:s-tc:aula-01:i5:c": {
            "label": "Archive it, since the anatomical region matches the exam order",
            "explanation": "The region matches, but laterality is not confirmed. Check the convention again: the letters are reversed."
          },
          "option:rtg-2026:s-tc:aula-01:i5:d": {
            "label": "Change the side on the order form to match what looks right",
            "explanation": "You never alter an order based on a guess. Follow the sequence: stop, describe, and report to the team."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-01:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can review side, plane, and HU values on a described series and recognize when a room rule calls for stopping, describing, and alerting the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Reviewing the basics before moving ahead saves the team from plenty of surprises."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-02": {
      "step:rtg-2026:s-tc:aula-02:abertura": {
        "kind": "presentation",
        "title": "Instrumentation and Acquisition",
        "body": "Today you will trace the x-ray beam from tube to detectors and explain what pitch compares.",
        "dialogue": {
          "setting": "CT scanner model in the lab",
          "lines": [
            {
              "text": "The model has a filter, collimator, detector... I memorized the names, but I keep mixing up what each part does."
            },
            {
              "text": "Memorizing names does not help much. I trace the beam path, part by part. It is much harder to lose track."
            },
            {
              "text": "So before the beam even reaches the patient, what has already changed in it?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-02:conceito": {
        "kind": "presentation",
        "title": "The beam path and pitch",
        "body": "Follow the beam path. The x-ray tube produces x-rays, and tube voltage and current set the beam intensity. The filter removes low-energy photons, lowering dose and reducing beam hardening. The collimator reduces scatter radiation and defines the beam and slice thickness. Detectors convert incoming x-rays into a signal, and the computer reconstructs the slices. The tube and detectors rotate inside the gantry. In helical mode, the table moves while the assembly rotates. Pitch divides table travel per rotation by beam width: 1 gives no overlap; below 1 overlaps; above 1 leaves gaps.",
        "keyPoints": [
          "Tube, filter, collimator, detectors, computer.",
          "Collimator: beam shape and slice thickness.",
          "Pitch: table travel per rotation divided by beam width."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M10 you saw CT geometry. What happens to the x-ray tube and detectors during acquisition?",
        "help": "Think about how the scanner collects measurements from many angles around the body.",
        "feedback": {
          "correct": "Right. The gantry houses both components, and they rotate around the patient together.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M10 you saw CT geometry. What happens to the x-ray tube and detectors during acquisition?",
        "options": {
          "option:rtg-2026:s-tc:aula-02:i1:a": {
            "label": "They rotate around the patient inside the gantry",
            "explanation": "Right. The gantry houses both components, and they rotate around the patient together."
          },
          "option:rtg-2026:s-tc:aula-02:i1:b": {
            "label": "They stay still while only the table moves forward",
            "explanation": "The table can move, but measurements from many angles come from rotation. Review M10."
          },
          "option:rtg-2026:s-tc:aula-02:i1:c": {
            "label": "Only the tube rotates, while detectors sit in the table",
            "explanation": "The detectors are not in the table: they sit inside the gantry along with the x-ray tube."
          },
          "option:rtg-2026:s-tc:aula-02:i1:d": {
            "label": "They spin in opposite directions outside the gantry",
            "explanation": "Both sit inside the gantry and rotate together as a single assembly. Check again."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Predict from this model: in one rotation, the table travels twice the beam width. What is the pitch?",
        "help": "Set up the fraction: which distance goes on top and which goes on the bottom?",
        "feedback": {
          "correct": "Right. Pitch divides table travel by beam width. This is a model calculation, not a setting to apply.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Predict from this model: in one rotation, the table travels twice the beam width. What is the pitch?",
        "options": {
          "option:rtg-2026:s-tc:aula-02:i2:a": {
            "label": "0.5, half a beam width per rotation",
            "explanation": "That ratio is flipped. The table travels more than one beam width, so the result is greater than 1."
          },
          "option:rtg-2026:s-tc:aula-02:i2:b": {
            "label": "1, one beam width per rotation",
            "explanation": "A pitch of 1 means the table travels exactly one beam width. Here it travels twice that."
          },
          "option:rtg-2026:s-tc:aula-02:i2:c": {
            "label": "4, twice the width squared",
            "explanation": "Pitch is a simple division with no squaring. Remember: table travel per rotation divided by beam width."
          },
          "option:rtg-2026:s-tc:aula-02:i2:d": {
            "label": "2, two beam widths per rotation",
            "explanation": "Right. Pitch divides table travel by beam width. This is a model calculation, not a setting to apply."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each CT scanner component to the role taught in this lesson.",
        "help": "Ask for each part: does it shape the beam, measure the beam, or house the assembly?",
        "feedback": {
          "correct": "Map complete: the filter shapes beam energy, the collimator shapes beam geometry, detectors measure, and the gantry supports the assembly.",
          "incorrect": "Retrace the beam path. The filter and collimator act before measurement, detectors measure, and the gantry is the housing."
        },
        "prompt": "Match each CT scanner component to the role taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-02:i3:1": {
            "left": "Filter",
            "right": "Removes low-energy photons"
          },
          "pair:rtg-2026:s-tc:aula-02:i3:2": {
            "left": "Collimator",
            "right": "Defines the beam and slice thickness"
          },
          "pair:rtg-2026:s-tc:aula-02:i3:3": {
            "left": "Detectors",
            "right": "Convert x-rays into a signal"
          },
          "pair:rtg-2026:s-tc:aula-02:i3:4": {
            "left": "Gantry",
            "right": "Houses the tube and detectors"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Follow the beam in the order taught in this lesson, from x-ray production to finished slice.",
        "help": "Start where the x-rays are produced and finish with what appears on screen.",
        "feedback": {
          "correct": "Right path: the beam starts at the tube, is filtered and collimated, reaches the detectors, and becomes a slice in the computer.",
          "incorrect": "Check again: the slice is last and depends on the signal, which depends on the beam. Start at the tube and move forward."
        },
        "prompt": "Follow the beam in the order taught in this lesson, from x-ray production to finished slice.",
        "items": {
          "item:rtg-2026:s-tc:aula-02:i4:5": "Computer reconstructs the slices",
          "item:rtg-2026:s-tc:aula-02:i4:4": "Detectors convert incoming rays into a signal",
          "item:rtg-2026:s-tc:aula-02:i4:1": "Tube produces the x-rays",
          "item:rtg-2026:s-tc:aula-02:i4:2": "Filter removes low-energy photons",
          "item:rtg-2026:s-tc:aula-02:i4:3": "Collimator defines the beam"
        }
      },
      "interaction:rtg-2026:s-tc:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about the equipment log?",
        "help": "Who in the department needs to know about this, and when?",
        "feedback": {
          "correct": "Right. Any circumstance that could affect quality or safety is reported right away. What to do with the scanner is the facility's decision.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about the equipment log?",
        "context": "In simulation, the mock equipment log shows that the constancy test, a routine check of equipment parameters, is overdue. Caio has not arrived yet, and the group wants to start right away.",
        "options": {
          "option:rtg-2026:s-tc:aula-02:i5:a": {
            "label": "Ignore the log and start, since the exercise is simple",
            "explanation": "The log flags something that can affect quality, whether the exercise is simple or not. Report it before starting."
          },
          "option:rtg-2026:s-tc:aula-02:i5:b": {
            "label": "Hold off and report the log entry to supervision",
            "explanation": "Right. Any circumstance that could affect quality or safety is reported right away. What to do with the scanner is the facility's decision."
          },
          "option:rtg-2026:s-tc:aula-02:i5:c": {
            "label": "Run a test myself and record the result in the log",
            "explanation": "Testing and logging on your own creates an unverified record. Bring the log to supervision."
          },
          "option:rtg-2026:s-tc:aula-02:i5:d": {
            "label": "Start anyway and check later if the image looks fine",
            "explanation": "A nice-looking image does not replace a constancy test. Remember what is expected: report the issue right away."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-02:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can follow the beam part by part, state what each component does, and read pitch as the ratio between table travel and beam width.",
        "dialogue": {
          "lines": [
            {
              "text": "In the scan room, knowing the beam path makes every system alert easier to understand."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-03": {
      "step:rtg-2026:s-tc:aula-03:abertura": {
        "kind": "presentation",
        "title": "Parameters, Image Quality, and Dose Indicators",
        "body": "Today you will predict how mAs, kV, pitch, and slice thickness shift noise, iodine visibility, and dose indicators without changing settings.",
        "dialogue": {
          "setting": "Classroom, mock dose reports on the desk",
          "lines": [
            {
              "text": "If higher tube current gives less noise, why not always set it to the maximum?"
            },
            {
              "text": "Good question. What else rises along with tube current? And who sets that balance in the department?"
            },
            {
              "text": "Let's look at every setting this way: what it gains and what it costs."
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-03:conceito": {
        "kind": "presentation",
        "title": "Every setting comes at a cost",
        "body": "Every setting has a trade-off, and the facility's approved protocol sets them. Higher mA or mAs gives less noise and higher dose. In this model alone, with everything else equal, quadrupling tube current doubles the signal-to-noise ratio and quadruples dose. Higher kV tends to give less noise with higher dose; lower kV makes iodine more visible. CTDIvol equals CTDIw divided by pitch: for the same CTDIw, higher pitch gives lower CTDIvol; lower pitch produces fewer interpolation artifacts. Thinner slices give more detail and more noise. CTDIvol and DLP indicate scanner output, not patient dose.",
        "keyPoints": [
          "Higher mAs: less noise, higher dose.",
          "Lower kV: iodine becomes more visible.",
          "CTDIvol and DLP indicate scanner output, not patient dose."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M10 you saw DLP on the dose report. How does it relate to CTDIvol?",
        "help": "The unit for DLP is mGy·cm. Where does that cm come from?",
        "feedback": {
          "correct": "Right. That is why a longer scan range increases DLP even when CTDIvol stays the same.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M10 you saw DLP on the dose report. How does it relate to CTDIvol?",
        "options": {
          "option:rtg-2026:s-tc:aula-03:i1:a": {
            "label": "It is CTDIvol divided by pitch",
            "explanation": "That division happens one step earlier: CTDIw divided by pitch gives CTDIvol. Review what goes into DLP."
          },
          "option:rtg-2026:s-tc:aula-03:i1:b": {
            "label": "It is CTDIvol plus series image noise",
            "explanation": "Noise describes image quality and is not part of DLP. Look at the unit mGy·cm for a clue."
          },
          "option:rtg-2026:s-tc:aula-03:i1:c": {
            "label": "It is CTDIvol times scan length",
            "explanation": "Right. That is why a longer scan range increases DLP even when CTDIvol stays the same."
          },
          "option:rtg-2026:s-tc:aula-03:i1:d": {
            "label": "It is CTDIvol adjusted for patient weight",
            "explanation": "These indicators do not account for patient size. Remember: they describe scanner output."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Make a prediction. On a phantom, only tube current goes up while everything else stays the same. What changes?",
        "help": "Think about how many photons reach the detector when tube current increases.",
        "feedback": {
          "correct": "Right. More photons improve the signal-to-noise ratio, and dose rises along with tube current.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Make a prediction. On a phantom, only tube current goes up while everything else stays the same. What changes?",
        "options": {
          "option:rtg-2026:s-tc:aula-03:i2:a": {
            "label": "Less noise and higher dose",
            "explanation": "Right. More photons improve the signal-to-noise ratio, and dose rises along with tube current."
          },
          "option:rtg-2026:s-tc:aula-03:i2:b": {
            "label": "More noise and lower dose",
            "explanation": "That is the opposite direction: it would happen if tube current dropped. Check both arrows again."
          },
          "option:rtg-2026:s-tc:aula-03:i2:c": {
            "label": "Less noise and lower dose",
            "explanation": "Lower noise comes at a cost. Dose does not drop when tube current increases."
          },
          "option:rtg-2026:s-tc:aula-03:i2:d": {
            "label": "More noise and higher dose",
            "explanation": "Dose does rise, but noise drops because more photons reach the detector."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each change to the effect taught in this lesson, with everything else equal.",
        "help": "For each change, ask: what does it improve and what does it cost?",
        "feedback": {
          "correct": "All four relationships in place. They explain what you see, while the approved protocol sets the values.",
          "incorrect": "Take one arrow at a time. Start with mAs and thin slices, then place kV and pitch."
        },
        "prompt": "Match each change to the effect taught in this lesson, with everything else equal.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-03:i3:1": {
            "left": "Higher mAs",
            "right": "Less noise and higher dose"
          },
          "pair:rtg-2026:s-tc:aula-03:i3:2": {
            "left": "Lower kV",
            "right": "Iodine more visible"
          },
          "pair:rtg-2026:s-tc:aula-03:i3:3": {
            "left": "Higher pitch, same CTDIw",
            "right": "Lower CTDIvol"
          },
          "pair:rtg-2026:s-tc:aula-03:i3:4": {
            "left": "Thinner slice",
            "right": "More detail and more noise"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What guidance do you give Duda?",
        "help": "Does the index describe the patient or the scanner? And who answers Mr. Jorge?",
        "feedback": {
          "correct": "Right. CTDIvol is an output index for comparison, not his absorbed dose, which also depends on body size. His question belongs with the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What guidance do you give Duda?",
        "context": "In simulation, Duda reads a series dose report and sees the CTDIvol. Mock patient Mr. Jorge asks: \"How much radiation did I get?\" Duda is about to read that number back to him.",
        "options": {
          "option:rtg-2026:s-tc:aula-03:i4:a": {
            "label": "The index shows scanner output: bring his question to the team",
            "explanation": "Right. CTDIvol is an output index for comparison, not his absorbed dose, which also depends on body size. His question belongs with the team."
          },
          "option:rtg-2026:s-tc:aula-03:i4:b": {
            "label": "Give him the CTDIvol, since that is the dose he received",
            "explanation": "CTDIvol is not the dose to the person on the table. Revisit what the index describes and refer his question to the team."
          },
          "option:rtg-2026:s-tc:aula-03:i4:c": {
            "label": "Add CTDIvol and DLP together and tell him the total",
            "explanation": "Adding those two has no physical meaning, and estimating patient dose is not a student's role."
          },
          "option:rtg-2026:s-tc:aula-03:i4:d": {
            "label": "Tell him the dose was zero so he does not worry",
            "explanation": "That would be untrue. Supporting him means listening and passing his question to the team without making up a number."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What technical difference explains this?",
        "help": "Write DLP as a product. If one factor is equal, which one is left?",
        "feedback": {
          "correct": "Right. With CTDIvol identical, scan length is the remaining factor that explains a higher DLP.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What technical difference explains this?",
        "context": "Two simulated series of the same region have the same CTDIvol. Series B has a much higher DLP than Series A. The values for mAs, kV, and pitch are identical on both reports.",
        "options": {
          "option:rtg-2026:s-tc:aula-03:i5:a": {
            "label": "Series B was displayed with a wider window",
            "explanation": "Windowing is a display adjustment and does not enter any dose indicator. Review what makes up DLP."
          },
          "option:rtg-2026:s-tc:aula-03:i5:b": {
            "label": "Series B used a much higher pitch",
            "explanation": "The case states that pitch is the same. Also, pitch affects CTDIvol, which is identical in both series."
          },
          "option:rtg-2026:s-tc:aula-03:i5:c": {
            "label": "Series B covered a longer scan range",
            "explanation": "Right. With CTDIvol identical, scan length is the remaining factor that explains a higher DLP."
          },
          "option:rtg-2026:s-tc:aula-03:i5:d": {
            "label": "Series B shows less noise on the image",
            "explanation": "Noise is an image quality feature and does not enter the DLP formula. Review its two terms."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-03:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can predict how mAs, kV, pitch, slice thickness, and dose indicators relate, and separate what the report says about the scanner from what it does not say about the patient.",
        "dialogue": {
          "lines": [
            {
              "text": "Understanding the relationship is yours. Changing the value belongs to the approved protocol and the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-04": {
      "step:rtg-2026:s-tc:aula-04:abertura": {
        "kind": "presentation",
        "title": "Reconstruction and Display in Depth",
        "body": "Today you will compare kernel, reconstruction method, and display field of view across described series and explain what changes.",
        "dialogue": {
          "setting": "Lab viewing workstation",
          "lines": [
            {
              "text": "Two series from the same training scan: one looks smooth, the other grainy with super crisp edges. Same window. What changed?"
            },
            {
              "text": "Check the reconstruction filter label. I always check that before thinking about radiation."
            },
            {
              "text": "If there was only one acquisition, what kind of difference is there between them?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-04:conceito": {
        "kind": "presentation",
        "title": "Kernel, method, and field of view",
        "body": "The computer turns measurements into slices. Filtered back projection is still used; iterative reconstruction compares calculated projections with measured data and reduces noise; deep-learning reconstruction also reduces noise and artifacts. The reconstruction filter, or kernel, trades detail against noise: a smooth kernel gives less noise and less detail, common for soft tissues; a sharp kernel gives more detail and, by comparison, more noise, common for bone. Increasing the display field of view makes pixels larger and lowers spatial resolution. If a required reconstruction is missing, describe the gap to the team and ask how to proceed.",
        "keyPoints": [
          "Smooth kernel: less noise, less detail.",
          "Sharp kernel: more detail, more noise, common for bone.",
          "Larger display field of view: larger pixel, lower resolution."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recalling the previous lesson: an acquisition is reconstructed with thinner slices. What tends to happen?",
        "help": "Think about how much tissue and how much signal fit inside a thin voxel.",
        "feedback": {
          "correct": "Right. A thinner voxel mixes fewer tissues together and collects less signal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recalling the previous lesson: an acquisition is reconstructed with thinner slices. What tends to happen?",
        "options": {
          "option:rtg-2026:s-tc:aula-04:i1:a": {
            "label": "Less detail and less noise",
            "explanation": "That is the effect of thicker slices. Review what changes inside a thinner voxel."
          },
          "option:rtg-2026:s-tc:aula-04:i1:b": {
            "label": "More detail and more noise",
            "explanation": "Right. A thinner voxel mixes fewer tissues together and collects less signal."
          },
          "option:rtg-2026:s-tc:aula-04:i1:c": {
            "label": "More detail and less noise",
            "explanation": "Detail improves, but signal per voxel drops so noise increases. You do not get both gains together."
          },
          "option:rtg-2026:s-tc:aula-04:i1:d": {
            "label": "Less detail and more noise",
            "explanation": "Thin slices do not lose detail; they mix fewer tissues. Check both arrows again."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Make a prediction. Two training series share the same acquisition and window: one uses a smooth kernel, the other a sharp kernel. What will the sharp-kernel series tend to show?",
        "help": "The kernel acts after acquisition. What does it trade for what?",
        "feedback": {
          "correct": "Right. A sharp kernel increases spatial resolution and, by comparison, makes the background look grainier.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Make a prediction. Two training series share the same acquisition and window: one uses a smooth kernel, the other a sharp kernel. What will the sharp-kernel series tend to show?",
        "options": {
          "option:rtg-2026:s-tc:aula-04:i2:a": {
            "label": "Less detail and less noise",
            "explanation": "That describes the smooth kernel. Review both sides of the trade-off."
          },
          "option:rtg-2026:s-tc:aula-04:i2:b": {
            "label": "More detail and lower dose",
            "explanation": "The kernel belongs to reconstruction, and this case has only one acquisition. Review what it actually trades."
          },
          "option:rtg-2026:s-tc:aula-04:i2:c": {
            "label": "More noise and higher dose",
            "explanation": "The acquisition is identical, so dose does not change. Look for what the kernel really trades."
          },
          "option:rtg-2026:s-tc:aula-04:i2:d": {
            "label": "More detail and more noise",
            "explanation": "Right. A sharp kernel increases spatial resolution and, by comparison, makes the background look grainier."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each reconstruction feature to the effect taught in this lesson.",
        "help": "Start with the two kernels, then ask which remaining feature changes pixel size.",
        "feedback": {
          "correct": "Four features, one effect each. All of them work on data already measured.",
          "incorrect": "Take them one at a time: the two kernels trade detail for noise, while field of view changes pixel size."
        },
        "prompt": "Match each reconstruction feature to the effect taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-04:i3:1": {
            "left": "Smooth kernel",
            "right": "Less noise, less detail"
          },
          "pair:rtg-2026:s-tc:aula-04:i3:2": {
            "left": "Sharp kernel",
            "right": "More detail, common for bone"
          },
          "pair:rtg-2026:s-tc:aula-04:i3:3": {
            "left": "Larger display field of view",
            "right": "Larger pixel, lower spatial resolution"
          },
          "pair:rtg-2026:s-tc:aula-04:i3:4": {
            "left": "Iterative reconstruction",
            "right": "Compares projections and reduces noise"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about this missing series?",
        "help": "What do you know for sure is missing, and who decides how to handle it?",
        "feedback": {
          "correct": "Right. The gap is clearly described, and deciding how to resolve it belongs to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about this missing series?",
        "context": "A mock training protocol calls for a sharp-kernel reconstruction for bone. On the workstation, only the smooth-kernel series is present, and the bone edges look poorly defined.",
        "options": {
          "option:rtg-2026:s-tc:aula-04:i4:a": {
            "label": "Describe the missing series to the team and ask how to proceed",
            "explanation": "Right. The gap is clearly described, and deciding how to resolve it belongs to the team."
          },
          "option:rtg-2026:s-tc:aula-04:i4:b": {
            "label": "Request a new scan because the bone edges look poor",
            "explanation": "Requesting a rescan is deciding on your own, and rescanning means new exposure. Describe the gap and ask."
          },
          "option:rtg-2026:s-tc:aula-04:i4:c": {
            "label": "Narrow the window until edges look sharp and archive it",
            "explanation": "Windowing changes display, and the required kernel would still be missing. Check the protocol again."
          },
          "option:rtg-2026:s-tc:aula-04:i4:d": {
            "label": "Archive it anyway, because less noise is always better",
            "explanation": "A smooth kernel lowers noise at the cost of detail, and the protocol calls for another kernel for bone. Report the gap."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is the technical reading and next step?",
        "help": "Compare the two series: what changes when only the field of view changes?",
        "feedback": {
          "correct": "Right. A larger field of view means larger pixels, and describing the comparison helps the team evaluate it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is the technical reading and next step?",
        "context": "In another training series, slices were generated with a display field of view much larger than the ordered region. A small structure looks blocky, while the same acquisition with a smaller field of view does not show this.",
        "options": {
          "option:rtg-2026:s-tc:aula-04:i5:a": {
            "label": "The scan lacked radiation: ask the team for higher mAs",
            "explanation": "The same acquisition with a smaller field of view does not look blocky. The cause is after acquisition, in pixel size."
          },
          "option:rtg-2026:s-tc:aula-04:i5:b": {
            "label": "The structure really looks like that: log it as a finding",
            "explanation": "Logging a finding is interpreting. Because the look changes with field of view, this is a technical observation."
          },
          "option:rtg-2026:s-tc:aula-04:i5:c": {
            "label": "Larger pixels lowered resolution: share the comparison with the team",
            "explanation": "Right. A larger field of view means larger pixels, and describing the comparison helps the team evaluate it."
          },
          "option:rtg-2026:s-tc:aula-04:i5:d": {
            "label": "The patient moved during scanning: repeat the exam",
            "explanation": "Motion would also show up in the other series. And repeating means new exposure, which is not your call."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-04:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can predict how kernel, reconstruction method, and display field of view affect detail and noise, and report differences between series to the team without requesting a new exposure on your own.",
        "dialogue": {
          "lines": [
            {
              "text": "Plenty of odd-looking images make sense once you read the series label before asking for anything."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-05": {
      "step:rtg-2026:s-tc:aula-05:abertura": {
        "kind": "presentation",
        "title": "Patient Prep and Contrast Media",
        "body": "Today you will recognize what to report to the team during prep and contrast without deciding, prescribing, or administering.",
        "dialogue": {
          "setting": "Simulated prep room",
          "lines": [
            {
              "text": "Excuse me, last time I got this contrast I broke out in skin patches. Do I need to tell someone?",
              "name": "Mr. Jorge"
            },
            {
              "text": "Caio, should I tell him not to worry? Or does that change the exam?"
            },
            {
              "text": "The team decides. Still, if what he said never reaches us, nobody can decide anything."
            },
            {
              "text": "So what is the student's exact role in this conversation?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-05:conceito": {
        "kind": "presentation",
        "title": "What is the team's role and what is yours",
        "body": "Prep and contrast belong to the team and the protocol; in training, you observe and report. The facility may instruct fasting for a few hours, removing jewelry, and changing clothes. For IV iodinated contrast, screening covers, among other things, prior reactions, allergies, kidney disease, diabetes, thyroid conditions, and pregnancy. A prior reaction is the strongest risk factor. Mild signs: nausea, itching, hives. Severe signs: trouble breathing, throat swelling, sharp drop in blood pressure. Pain or swelling at the IV site may signal extravasation. A skin rash can appear hours or days later. For any sign, your role is to alert the team right away.",
        "keyPoints": [
          "Deciding, prescribing, and administering: the team's role.",
          "Prior contrast reaction: the strongest risk factor.",
          "Any new sign or patient statement: alert the team right away."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In lesson S-TC.03 you learned a relationship between kV and iodine. What is it?",
        "help": "Think back to the parameters lesson and the sentence about iodine.",
        "feedback": {
          "correct": "Right. That is a physical relationship; choosing the kV setting still belongs to the approved protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In lesson S-TC.03 you learned a relationship between kV and iodine. What is it?",
        "options": {
          "option:rtg-2026:s-tc:aula-05:i1:a": {
            "label": "Higher kV makes iodine more visible",
            "explanation": "That is the opposite direction. Review the relationship taught in the parameters lesson."
          },
          "option:rtg-2026:s-tc:aula-05:i1:b": {
            "label": "kV does not affect iodine visibility",
            "explanation": "Iodine visibility does change with kV. Revisit the parameters lesson and check the direction."
          },
          "option:rtg-2026:s-tc:aula-05:i1:c": {
            "label": "Lower kV erases iodine from the image",
            "explanation": "Iodine does not disappear at lower kV: it stands out more clearly. Check again."
          },
          "option:rtg-2026:s-tc:aula-05:i1:d": {
            "label": "Lower kV makes iodine more visible",
            "explanation": "Right. That is a physical relationship; choosing the kV setting still belongs to the approved protocol."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each training situation to what it represents and what you do.",
        "help": "First separate what shows up before the scan from what happens during the injection.",
        "feedback": {
          "correct": "In every case your role is the same: report right away. What changes is what the team will evaluate.",
          "incorrect": "Review the lesson groups: mild signs, severe signs, IV site signs, and history found before the exam."
        },
        "prompt": "Match each training situation to what it represents and what you do.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-05:i2:1": {
            "left": "Nausea and itching",
            "right": "Mild sign: alert the team right away"
          },
          "pair:rtg-2026:s-tc:aula-05:i2:2": {
            "left": "Trouble breathing",
            "right": "Severe sign: call the team right away"
          },
          "pair:rtg-2026:s-tc:aula-05:i2:3": {
            "left": "Pain and swelling at the IV site",
            "right": "Possible extravasation: alert the team right away"
          },
          "pair:rtg-2026:s-tc:aula-05:i2:4": {
            "left": "Prior reaction on the chart",
            "right": "Information to report before the exam"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your role right now?",
        "help": "Who decides what to do with this history, and what needs to happen first?",
        "feedback": {
          "correct": "Right. A prior reaction is the strongest risk factor. The team evaluates it, and they need to know before proceeding.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your role right now?",
        "context": "Mr. Jorge's mock chart reads: \"developed hives after iodinated contrast two years ago.\" The console protocol includes contrast. Caio is in another room, and the training group is waiting.",
        "options": {
          "option:rtg-2026:s-tc:aula-05:i3:a": {
            "label": "Remove contrast from the order and proceed without it",
            "explanation": "Deciding whether to use contrast is not a student's task. Bring the history to those who decide."
          },
          "option:rtg-2026:s-tc:aula-05:i3:b": {
            "label": "Bring this information to the team before any prep",
            "explanation": "Right. A prior reaction is the strongest risk factor. The team evaluates it, and they need to know before proceeding."
          },
          "option:rtg-2026:s-tc:aula-05:i3:c": {
            "label": "Proceed, since the reaction was mild and years ago",
            "explanation": "Weighing severity and timing is the team's evaluation. Your role is to make sure they have the information."
          },
          "option:rtg-2026:s-tc:aula-05:i3:d": {
            "label": "Tell Mr. Jorge to take allergy medication beforehand",
            "explanation": "That would be prescribing, which is outside your role. Remember: observe and report."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do when she says this?",
        "help": "What could her statement point to? Review what the lesson says about this sign.",
        "feedback": {
          "correct": "Right. Pain and swelling can mean extravasation. European guidelines call for stopping the injection and consulting the physician; that action is the team's, and reporting immediately is yours.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do when she says this?",
        "context": "During a simulated injection, Ms. Marta says: \"It hurts and feels swollen right here in my arm where the needle is.\" The simulated injection is still running, and imaging professional Caio is at the console.",
        "options": {
          "option:rtg-2026:s-tc:aula-05:i4:a": {
            "label": "Ask her to hold on until the injection finishes",
            "explanation": "European guidelines call for stopping the injection, and asking her to wait goes the opposite way. That pain must be reported right away."
          },
          "option:rtg-2026:s-tc:aula-05:i4:b": {
            "label": "Massage her arm to help spread the fluid out",
            "explanation": "Touching the site and treating it is not your role. Alert the team who can assess the patient."
          },
          "option:rtg-2026:s-tc:aula-05:i4:c": {
            "label": "Place a compress on it and tell Caio afterward",
            "explanation": "Local management belongs to the team, and alerting cannot wait until the end. Remember: report right away."
          },
          "option:rtg-2026:s-tc:aula-05:i4:d": {
            "label": "Alert Caio right away about what she reported",
            "explanation": "Right. Pain and swelling can mean extravasation. European guidelines call for stopping the injection and consulting the physician; that action is the team's, and reporting immediately is yours."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with what he told you?",
        "help": "The chart differs from what he said. Who needs to know?",
        "feedback": {
          "correct": "Right. The facility screens for allergies, and the team evaluates what matters for his case.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with what he told you?",
        "context": "On the mock chart, Mr. Alceu checked no allergies. Before lying on the table, he mentions to you: \"I only have a shrimp allergy, I skipped writing it down because it probably does not matter.\"",
        "options": {
          "option:rtg-2026:s-tc:aula-05:i5:a": {
            "label": "Tell him a shrimp allergy rules out using contrast",
            "explanation": "According to the reference, seafood allergy is not linked to iodinated contrast, and making that call is not your role."
          },
          "option:rtg-2026:s-tc:aula-05:i5:b": {
            "label": "Note what he said and report it to the team to evaluate",
            "explanation": "Right. The facility screens for allergies, and the team evaluates what matters for his case."
          },
          "option:rtg-2026:s-tc:aula-05:i5:c": {
            "label": "Tell him it does not matter and proceed silently",
            "explanation": "He just shared information missing from the chart. Judging and omitting it is not your role: pass it along."
          },
          "option:rtg-2026:s-tc:aula-05:i5:d": {
            "label": "Ask him to bring it up with the physician afterward",
            "explanation": "Afterward could be too late, and the information already reached you. Bring it to the team now."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-05:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can recognize information or signs that must reach the team and report them right away, without deciding on contrast, prescribing, administering, or managing a reaction.",
        "dialogue": {
          "lines": [
            {
              "text": "The right report at the right moment is a real part of patient safety."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-06": {
      "step:rtg-2026:s-tc:aula-06:abertura": {
        "kind": "presentation",
        "title": "Technical Organization by Region and Purpose",
        "body": "Today you will verify whether region, scan range, phases, and reconstructions match the protocol, without choosing them yourself.",
        "dialogue": {
          "setting": "Mock protocol board in the lab",
          "lines": [
            {
              "text": "Chest, abdomen, bone, vessels... There are so many protocols here. Do I have to memorize all of them?"
            },
            {
              "text": "Not from memory. That is exactly why they are written down. I still check them after all these years."
            },
            {
              "text": "If the team sets the protocol, what is left for you to verify?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-06:conceito": {
        "kind": "presentation",
        "title": "The protocol organizes; you verify",
        "body": "The department needs written, current, accessible protocols, and the team follows them. The ordered region and clinical question organize the protocol: scan range, phases, and reconstructions. Choosing protocols belongs to the team. In simulation, check in order: read the region and question; open the indicated protocol; compare scan range, phases, and reconstructions; report discrepancies to the team. Examples: in the chest, breathing and motion blur images; bone usually uses a sharp kernel and soft tissue a smooth one; CT angiography acquires images as contrast passes through vessels; phase timing depends on the question. Limiting scan range to the ordered region also lowers DLP.",
        "keyPoints": [
          "Written, current, and accessible protocols.",
          "Choosing belongs to the team; verifying is your role here.",
          "Scanning beyond what is needed raises DLP."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recalling S-TC.04: in a reconstruction intended for bone, which kernel is typically used?",
        "help": "Bone calls for crisp edges. Which of the two kernels gives more detail?",
        "feedback": {
          "correct": "Right. It increases spatial resolution, which helps show bone borders, at the cost of more noise.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recalling S-TC.04: in a reconstruction intended for bone, which kernel is typically used?",
        "options": {
          "option:rtg-2026:s-tc:aula-06:i1:a": {
            "label": "Sharp kernel",
            "explanation": "Right. It increases spatial resolution, which helps show bone borders, at the cost of more noise."
          },
          "option:rtg-2026:s-tc:aula-06:i1:b": {
            "label": "Smooth kernel",
            "explanation": "A smooth kernel is more common for soft tissues. Review the trade-off between detail and noise."
          },
          "option:rtg-2026:s-tc:aula-06:i1:c": {
            "label": "Unfiltered back projection",
            "explanation": "The method taught is filtered back projection, and the kernel is that filter. Revisit the two kernel types."
          },
          "option:rtg-2026:s-tc:aula-06:i1:d": {
            "label": "Bone window, with no kernel",
            "explanation": "Windowing is a display setting and does not replace the reconstruction filter. Review S-TC.04."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: You receive a mock order at the training workstation. Put the verification steps in the order taught in this lesson.",
        "help": "What do you need in hand before you can compare?",
        "feedback": {
          "correct": "Right sequence: read the order first, open the indicated protocol, compare, and report to the team if needed.",
          "incorrect": "Check again: without reading the order you cannot compare anything, and the team hears about discrepancies after comparison."
        },
        "prompt": "You receive a mock order at the training workstation. Put the verification steps in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-tc:aula-06:i2:3": "Compare scan range, phases, and reconstructions",
          "item:rtg-2026:s-tc:aula-06:i2:4": "Report any discrepancy to the team",
          "item:rtg-2026:s-tc:aula-06:i2:1": "Read the ordered region and clinical question",
          "item:rtg-2026:s-tc:aula-06:i2:2": "Open the protocol indicated by the team"
        }
      },
      "interaction:rtg-2026:s-tc:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each region or purpose to the key point taught in this lesson.",
        "help": "Start with the two reconstructions, which call for different kernels.",
        "feedback": {
          "correct": "Four key points in place. They help you understand the protocol, not choose it on your own.",
          "incorrect": "Review the concept examples. The two kernels go with the reconstruction goals; the other two deal with motion and contrast."
        },
        "prompt": "Match each region or purpose to the key point taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-06:i3:1": {
            "left": "Chest",
            "right": "Breathing and motion can blur the image"
          },
          "pair:rtg-2026:s-tc:aula-06:i3:2": {
            "left": "Bone reconstruction",
            "right": "Usually uses a sharp kernel"
          },
          "pair:rtg-2026:s-tc:aula-06:i3:3": {
            "left": "Soft-tissue reconstruction",
            "right": "Usually uses a smooth kernel"
          },
          "pair:rtg-2026:s-tc:aula-06:i3:4": {
            "left": "CT angiography",
            "right": "Images acquired as contrast passes through vessels"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about this scan range?",
        "help": "Compare the scan range with the protocol and think about when the alert matters.",
        "feedback": {
          "correct": "Right. Scanning beyond what is needed raises DLP. You flag the discrepancy, and the team verifies and adjusts.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about this scan range?",
        "context": "The mock order is for an abdominal CT, and the team-indicated protocol covers that region. Before the simulated scan starts, you see the console scan range starting high enough to cover the entire chest.",
        "options": {
          "option:rtg-2026:s-tc:aula-06:i4:a": {
            "label": "Shorten the scan range myself to save training time",
            "explanation": "You spotted the issue accurately, but adjusting it yourself is not your role. Bring it to the team."
          },
          "option:rtg-2026:s-tc:aula-06:i4:b": {
            "label": "Proceed, since covering more anatomy always helps",
            "explanation": "Covering extra anatomy also increases DLP, and the protocol is for the abdomen. Review optimization."
          },
          "option:rtg-2026:s-tc:aula-06:i4:c": {
            "label": "Before scanning, tell the team the range exceeds the region",
            "explanation": "Right. Scanning beyond what is needed raises DLP. You flag the discrepancy, and the team verifies and adjusts."
          },
          "option:rtg-2026:s-tc:aula-06:i4:d": {
            "label": "Proceed and note the difference in the log afterward",
            "explanation": "Once the scan runs, the exposure has already happened. The alert matters before acquisition."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about the missing phase?",
        "help": "Compare the archive with the protocol and think about who can explain the difference.",
        "feedback": {
          "correct": "Right. There may be a reason you do not know, and the team who ran the exam needs to verify the omission.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about the missing phase?",
        "context": "During a training check, the mock protocol lists two contrast phases for the exam. The archive contains only one series, and the report does not explain why the other is missing. The mock patient has already left the room.",
        "options": {
          "option:rtg-2026:s-tc:aula-06:i5:a": {
            "label": "Call the patient back in to acquire the second phase",
            "explanation": "Calling the patient back means another exposure and injection, which is the team's decision. Start by describing."
          },
          "option:rtg-2026:s-tc:aula-06:i5:b": {
            "label": "Describe the missing phase and bring the question to the team",
            "explanation": "Right. There may be a reason you do not know, and the team who ran the exam needs to verify the omission."
          },
          "option:rtg-2026:s-tc:aula-06:i5:c": {
            "label": "Mark the exam complete because one series is archived",
            "explanation": "Having one series does not finish the check. Compare the archive against what the protocol lists."
          },
          "option:rtg-2026:s-tc:aula-06:i5:d": {
            "label": "Rename the series so it counts as both phases",
            "explanation": "That falsifies the record. Describe what is missing and ask the team for support."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-06:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can read an order, compare it with the indicated protocol, and point out scan range, phase, or reconstruction discrepancies to the team without choosing the exam, protocol, or phase.",
        "dialogue": {
          "lines": [
            {
              "text": "Protocols aren't a crutch for people who forget. They're how a team works together."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-07": {
      "step:rtg-2026:s-tc:aula-07:abertura": {
        "kind": "presentation",
        "title": "Artifacts and Equipment Faults",
        "body": "Today you will describe an artifact on a described series, identify its likely source, and report it to the team without calling it disease.",
        "dialogue": {
          "setting": "Reviewing training series",
          "lines": [
            {
              "text": "Lia, look at this series: dark bands between the bones. Could that be something inside the patient?"
            },
            {
              "text": "What exactly do you see, and on which slices? Before saying what it is, say what it looks like."
            },
            {
              "text": "If a pattern on the image is not really in the body, where could it come from?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-07:conceito": {
        "kind": "presentation",
        "title": "Three sources and one clear report",
        "body": "An artifact is something on the image not present in the body. There are three sources. Patient: motion causes blur, double images, and streaks; patient jewelry and metal, removed when possible, cause intense streaks. Physics: beam hardening creates dark bands between dense structures and cupping artifact; partial volume mixes tissues in a voxel and shades borders, which thinner slices reduce. Equipment: rings come from a faulty or misaligned detector element; tube arcing requires technical evaluation. Some artifacts mimic disease, so do not interpret. Describe series, slices, and appearance to the team. Repeating is their call, as it adds exposure.",
        "keyPoints": [
          "Sources: patient, physics, equipment.",
          "Artifacts can mimic disease: describe, do not interpret.",
          "Repeating adds exposure, so the team decides."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recalling M10: what does a thinner slice do to tissue mixing inside a voxel?",
        "help": "Think about voxel size when slice thickness decreases.",
        "feedback": {
          "correct": "Right. That is why thinner slices reduce partial volume effect, at the cost of more noise.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recalling M10: what does a thinner slice do to tissue mixing inside a voxel?",
        "options": {
          "option:rtg-2026:s-tc:aula-07:i1:a": {
            "label": "It mixes more tissues together",
            "explanation": "That happens with thicker slices, which pack more tissue into the same voxel."
          },
          "option:rtg-2026:s-tc:aula-07:i1:b": {
            "label": "It eliminates all image noise",
            "explanation": "Thinner slices increase noise rather than removing it. Review the trade-off."
          },
          "option:rtg-2026:s-tc:aula-07:i1:c": {
            "label": "It does not change tissue mixing",
            "explanation": "Slice thickness directly changes how much tissue fits inside a voxel. Check again."
          },
          "option:rtg-2026:s-tc:aula-07:i1:d": {
            "label": "It mixes fewer tissues together",
            "explanation": "Right. That is why thinner slices reduce partial volume effect, at the cost of more noise."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match what the series shows to the technical cause taught in this lesson.",
        "help": "Two of these are patient-related, one is beam physics, and one is equipment.",
        "feedback": {
          "correct": "Four appearances, four causes. This link sharpens your description to the team, while they still verify it.",
          "incorrect": "Review the three sources in the concept. Start with patient factors, then beam physics and equipment."
        },
        "prompt": "Match what the series shows to the technical cause taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-07:i2:1": {
            "left": "Blur and double image after the patient moved",
            "right": "Motion"
          },
          "pair:rtg-2026:s-tc:aula-07:i2:2": {
            "left": "Intense streaks radiating from jewelry",
            "right": "Metal"
          },
          "pair:rtg-2026:s-tc:aula-07:i2:3": {
            "left": "Dark bands between two dense structures",
            "right": "Beam hardening"
          },
          "pair:rtg-2026:s-tc:aula-07:i2:4": {
            "left": "Rings across the image",
            "right": "Faulty detector element"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On a training series, dark bands appear between two dense structures across consecutive slices. Which source taught in this lesson fits this pattern?",
        "help": "Look at what sits on either side of the dark bands: dense structures.",
        "feedback": {
          "correct": "Right. Low-energy photons are absorbed first and the beam hardens, creating those dark bands.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On a training series, dark bands appear between two dense structures across consecutive slices. Which source taught in this lesson fits this pattern?",
        "options": {
          "option:rtg-2026:s-tc:aula-07:i3:a": {
            "label": "Beam physics",
            "explanation": "Right. Low-energy photons are absorbed first and the beam hardens, creating those dark bands."
          },
          "option:rtg-2026:s-tc:aula-07:i3:b": {
            "label": "Patient motion",
            "explanation": "Motion causes blur and double images, not dark bands locked between dense structures."
          },
          "option:rtg-2026:s-tc:aula-07:i3:c": {
            "label": "Detector fault",
            "explanation": "A detector fault typically appears as rings. Review the pattern described in this case."
          },
          "option:rtg-2026:s-tc:aula-07:i3:d": {
            "label": "Window setting",
            "explanation": "Windowing changes display, not a pattern tied to dense structures in the beam."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about this pattern?",
        "help": "The pattern repeats across different patients. What does that point to, and who needs to know?",
        "feedback": {
          "correct": "Right. The pattern points to the equipment. Reporting immediately is every team member's duty, and the facility decides next steps.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about this pattern?",
        "context": "While reviewing training scans, you notice rings on several series acquired on the same mock scanner across different mock patients. Nobody has mentioned it during the shift, and the next list of simulated exams is already open.",
        "options": {
          "option:rtg-2026:s-tc:aula-07:i4:a": {
            "label": "Proceed, because rings do not affect exam safety",
            "explanation": "Rings can degrade image quality, and that must be reported. Pause and bring the series to supervision."
          },
          "option:rtg-2026:s-tc:aula-07:i4:b": {
            "label": "Recalibrate the detectors from the console menu",
            "explanation": "Intervening on the scanner is not your role. Evaluation belongs to service engineering. Alert supervision."
          },
          "option:rtg-2026:s-tc:aula-07:i4:c": {
            "label": "Alert supervision and cite the affected series",
            "explanation": "Right. The pattern points to the equipment. Reporting immediately is every team member's duty, and the facility decides next steps."
          },
          "option:rtg-2026:s-tc:aula-07:i4:d": {
            "label": "Delete the series and redo the shift's training scans",
            "explanation": "Deleting destroys the evidence the team needs. Preserve the series and report them."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about these streaks?",
        "help": "What in the chart explains the appearance, and what would repeating cause?",
        "feedback": {
          "correct": "Right. Your description links the appearance to its likely source, and the team decides whether anything changes, including repeating.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about these streaks?",
        "context": "On a simulated neck series, intense streaks radiate from a very dense spot. The chart notes that Ms. Marta lay on the table wearing a necklace. The image is on the console, and she is still in the room.",
        "options": {
          "option:rtg-2026:s-tc:aula-07:i5:a": {
            "label": "Repeat the scan without the necklace to save time",
            "explanation": "The likely cause makes sense, but repeating means new exposure and is the team's decision. Start by describing."
          },
          "option:rtg-2026:s-tc:aula-07:i5:b": {
            "label": "Adjust the window until the streaks fade and archive",
            "explanation": "Hiding streaks on screen does not fix the acquisition. Describe them and bring them to the team."
          },
          "option:rtg-2026:s-tc:aula-07:i5:c": {
            "label": "Describe the streaks and necklace to the team and wait",
            "explanation": "Right. Your description links the appearance to its likely source, and the team decides whether anything changes, including repeating."
          },
          "option:rtg-2026:s-tc:aula-07:i5:d": {
            "label": "Note in the chart that there is a neck finding",
            "explanation": "Logging a clinical finding is interpreting, and the pattern points to metal. Describe what you saw without naming disease."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-07:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can describe an artifact by appearance, identify its likely source, and give the team a report with series and slice numbers, without interpreting it as disease or repeating on your own.",
        "dialogue": {
          "lines": [
            {
              "text": "A clear report can prevent an unnecessary exposure. That is patient care too."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-08": {
      "step:rtg-2026:s-tc:aula-08:abertura": {
        "kind": "presentation",
        "title": "Capstone Case: Comparing Series",
        "body": "Today you will compare two described series and justify a verification request to the team.",
        "dialogue": {
          "setting": "Training workstation, end of simulated shift",
          "lines": [
            {
              "text": "Two series from the same training scan. I want a justification another person can verify, not an opinion."
            },
            {
              "text": "But these two differ in a bunch of ways. Where do I even start?"
            },
            {
              "text": "It helps to ask four questions, always in the same order. Which one would you ask first?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-08:conceito": {
        "kind": "presentation",
        "title": "Four questions for comparing series",
        "body": "Comparing two series means answering four questions in order. What is the same? What differs? Does the difference come from display, reconstruction, acquisition, or equipment? What should go to the team? Display and reconstruction use already measured data; acquisition does not. Your handoff is a verifiable justification another person can check: series, slices, appearance, likely source, and request. You do not fix things alone, diagnose, or decide to repeat. This lesson trains reasoning on text descriptions: it does not prove live CT scanner operation, which requires formal training and supervision.",
        "keyPoints": [
          "Same, different, source, request: in that order.",
          "Justification: series, slices, appearance, source, request.",
          "Training on text descriptions does not prove live operation."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recalling S-TC.07: a series shows an artifact and someone suggests repeating the scan. Who decides, and why?",
        "help": "Think about what repeating causes and who is responsible for it.",
        "feedback": {
          "correct": "Right. Your role is to deliver the description that helps the team make that call.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recalling S-TC.07: a series shows an artifact and someone suggests repeating the scan. Who decides, and why?",
        "options": {
          "option:rtg-2026:s-tc:aula-08:i1:a": {
            "label": "The student, if the image looks poor",
            "explanation": "Describing the image is part of your report, but the decision is not yours. Review S-TC.07."
          },
          "option:rtg-2026:s-tc:aula-08:i1:b": {
            "label": "The team, because repeating adds exposure",
            "explanation": "Right. Your role is to deliver the description that helps the team make that call."
          },
          "option:rtg-2026:s-tc:aula-08:i1:c": {
            "label": "The patient, if they agree to repeat",
            "explanation": "Patient agreement is not enough: the technical decision belongs to the team. Check again."
          },
          "option:rtg-2026:s-tc:aula-08:i1:d": {
            "label": "The student, if the DLP value is low",
            "explanation": "A low indicator does not authorize a repeat. Deciding to repeat still belongs to the team."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: You receive two training series to compare. Put the steps in the order taught in this lesson.",
        "help": "What has to be clear before you can identify a likely source?",
        "feedback": {
          "correct": "Right sequence: what is the same narrows the possibilities, what differs guides the source, and the justification goes to the team.",
          "incorrect": "Check again: you can only pinpoint the source after knowing what differs, and the team receives the finished justification."
        },
        "prompt": "You receive two training series to compare. Put the steps in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-tc:aula-08:i2:1": "List what is the same in both series",
          "item:rtg-2026:s-tc:aula-08:i2:3": "Identify the likely source of the difference",
          "item:rtg-2026:s-tc:aula-08:i2:2": "List what differs between them",
          "item:rtg-2026:s-tc:aula-08:i2:4": "Bring the justification to the team"
        }
      },
      "interaction:rtg-2026:s-tc:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Where does the difference most likely come from?",
        "help": "Cross out everything the case says is the same. What is left to explain sharper detail and grain?",
        "feedback": {
          "correct": "Right. With acquisition unchanged, sharper detail and grainier background point to the kernel.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Where does the difference most likely come from?",
        "context": "Two series from the same training scan share the same CTDIvol, DLP, slice thickness, and window. On Series B, bone borders look crisper and the background looks grainier.",
        "options": {
          "option:rtg-2026:s-tc:aula-08:i3:a": {
            "label": "Display: Series B uses a different window",
            "explanation": "The case states that the window is the same. Look at what remains after ruling out what matches."
          },
          "option:rtg-2026:s-tc:aula-08:i3:b": {
            "label": "Acquisition: Series B received higher mAs",
            "explanation": "Higher mAs would lower noise and change CTDIvol, yet the dose indicators are identical."
          },
          "option:rtg-2026:s-tc:aula-08:i3:c": {
            "label": "Patient: there was motion during Series B",
            "explanation": "Motion produces blur and double images. Here the bone borders are actually sharper."
          },
          "option:rtg-2026:s-tc:aula-08:i3:d": {
            "label": "Reconstruction: Series B uses a sharp kernel",
            "explanation": "Right. With acquisition unchanged, sharper detail and grainier background point to the kernel."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each difference between two series to its most likely source, according to this lesson.",
        "help": "Ask for each difference: is it screen, calculation, scan, or hardware?",
        "feedback": {
          "correct": "Four sources in place. Knowing where a difference comes from structures what you bring to the team.",
          "incorrect": "Review: windowing is display, kernel is calculation, dose index comes from acquisition, and a pattern repeating across patients points to hardware."
        },
        "prompt": "Match each difference between two series to its most likely source, according to this lesson.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-08:i4:1": {
            "left": "Only the window differs",
            "right": "Display"
          },
          "pair:rtg-2026:s-tc:aula-08:i4:2": {
            "left": "Only the kernel differs",
            "right": "Reconstruction"
          },
          "pair:rtg-2026:s-tc:aula-08:i4:3": {
            "left": "CTDIvol differs",
            "right": "Acquisition"
          },
          "pair:rtg-2026:s-tc:aula-08:i4:4": {
            "left": "Rings across different patients",
            "right": "Equipment"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which justification do you bring to the team?",
        "help": "Answer the four questions in order before reading the options.",
        "feedback": {
          "correct": "Right. You state what differs, the likely source of each issue, and a clear request. The team decides.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which justification do you bring to the team?",
        "context": "Series A and Series B come from the same training scan, with an abdominal order. CTDIvol is the same. Series B has a higher DLP, and its scan range starts well above the abdomen. The first slices of Series B show blur and double images, and the chart notes the mock patient coughed right then.",
        "options": {
          "option:rtg-2026:s-tc:aula-08:i5:a": {
            "label": "B is more complete and has more data: propose archiving only B",
            "explanation": "Extra scan range is not an advantage when it exceeds the order, and it drives the higher DLP. Compare with the order."
          },
          "option:rtg-2026:s-tc:aula-08:i5:b": {
            "label": "B exceeds the ordered range and shows motion blur: request review",
            "explanation": "Right. You state what differs, the likely source of each issue, and a clear request. The team decides."
          },
          "option:rtg-2026:s-tc:aula-08:i5:c": {
            "label": "A is incomplete because DLP is lower: propose redoing Series A",
            "explanation": "A lower DLP fits Series A's shorter scan range. Redoing it would add exposure with no described reason."
          },
          "option:rtg-2026:s-tc:aula-08:i5:d": {
            "label": "B's blur vanishes with another window: adjust and archive it",
            "explanation": "Windowing cannot undo motion, and archiving alone bypasses the team. Revisit the four questions."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-08:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can compare text-described series, separate display, reconstruction, acquisition, and equipment, and write a verifiable justification. This is reasoning in simulation, not proof of live operation.",
        "dialogue": {
          "lines": [
            {
              "text": "A strong justification is one another person can check without being inside your head."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-tc:aula-01:c1": {
      "prompt": "Mock patient Mr. Alceu asks for his 8-year-old grandson to stay in the room to calm him during the scan. His adult daughter is also there. What do you do?",
      "options": {
        "option:rtg-2026:s-tc:aula-01:c1:a": "Let him stay, as long as he wears a protective garment",
        "option:rtg-2026:s-tc:aula-01:c1:b": "Agree, since it is Mr. Alceu's first CT scan",
        "option:rtg-2026:s-tc:aula-01:c1:c": "Avoid involving the grandson and bring the request to the team",
        "option:rtg-2026:s-tc:aula-01:c1:d": "Approve it, since the boy is a family member"
      },
      "feedback": {
        "correct": "Right. A child is avoided in that role whenever someone else is available. The team decides whether a willing adult can stay or whether another approach works.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-01:c2": {
      "prompt": "A classmate suggests repeating a training scan just to get the sagittal plane. What do you bring up with the team?",
      "options": {
        "option:rtg-2026:s-tc:aula-01:c2:a": "The sagittal plane comes from axial data, with no new exposure",
        "option:rtg-2026:s-tc:aula-01:c2:b": "The sagittal plane requires a new scan with different positioning",
        "option:rtg-2026:s-tc:aula-01:c2:c": "The sagittal plane is only available with a lung window",
        "option:rtg-2026:s-tc:aula-01:c2:d": "The sagittal plane requires a different IV contrast agent"
      },
      "feedback": {
        "correct": "Right. Coronal and sagittal planes are computed from the axial data, so needing another plane does not require a repeat scan.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-02:c1": {
      "prompt": "Duda wrote in her notes that the beam filter reconstructs the slices. What correction do you suggest?",
      "options": {
        "option:rtg-2026:s-tc:aula-02:c1:a": "It defines the beam and the slice thickness",
        "option:rtg-2026:s-tc:aula-02:c1:b": "It converts incoming x-rays into an electrical signal",
        "option:rtg-2026:s-tc:aula-02:c1:c": "It houses the scanner's tube and detectors",
        "option:rtg-2026:s-tc:aula-02:c1:d": "It removes low-energy photons from the beam"
      },
      "feedback": {
        "correct": "Right. The filter acts on the beam before any slice exists, removing low-energy photons.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-02:c2": {
      "prompt": "A simulated acquisition log shows a pitch below 1. What does that tell you about the table?",
      "options": {
        "option:rtg-2026:s-tc:aula-02:c2:a": "It travels more than one beam width per rotation",
        "option:rtg-2026:s-tc:aula-02:c2:b": "It travels less than one beam width per rotation",
        "option:rtg-2026:s-tc:aula-02:c2:c": "It stays stationary during the entire acquisition",
        "option:rtg-2026:s-tc:aula-02:c2:d": "It travels exactly one beam width per rotation"
      },
      "feedback": {
        "correct": "Right. A pitch below 1 means table travel is less than the beam width, creating overlap.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-03:c1": {
      "prompt": "Noise on a training series catches your eye. A classmate suggests raising mAs in the protocol for the next scan without telling anyone. How do you respond?",
      "options": {
        "option:rtg-2026:s-tc:aula-03:c1:a": "Raise mAs, since more current always improves the scan",
        "option:rtg-2026:s-tc:aula-03:c1:b": "The facility owns the protocol: describe the noise to the team",
        "option:rtg-2026:s-tc:aula-03:c1:c": "Lower kV, since that removes noise from the image",
        "option:rtg-2026:s-tc:aula-03:c1:d": "Change the window and log that the noise was corrected"
      },
      "feedback": {
        "correct": "Right. The team follows the facility's protocols. You describe what you saw, and those qualified to evaluate decide.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-03:c2": {
      "prompt": "In this model, with everything else equal, tube current is quadrupled. What happens to the signal-to-noise ratio?",
      "options": {
        "option:rtg-2026:s-tc:aula-03:c2:a": "It quadruples",
        "option:rtg-2026:s-tc:aula-03:c2:b": "It drops by half",
        "option:rtg-2026:s-tc:aula-03:c2:c": "It stays the same",
        "option:rtg-2026:s-tc:aula-03:c2:d": "It doubles"
      },
      "feedback": {
        "correct": "Right. The ratio improves much less than the current rises: four times the current gives twice the signal-to-noise ratio.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-04:c1": {
      "prompt": "Duda compares two reconstructions of the same acquisition at the same slice thickness: one iterative and one filtered back projection. Which tends to show less noise?",
      "options": {
        "option:rtg-2026:s-tc:aula-04:c1:a": "Iterative reconstruction",
        "option:rtg-2026:s-tc:aula-04:c1:b": "Filtered back projection",
        "option:rtg-2026:s-tc:aula-04:c1:c": "Both will have equal noise",
        "option:rtg-2026:s-tc:aula-04:c1:d": "It depends only on the window"
      },
      "feedback": {
        "correct": "Right. Iterative reconstruction compares calculated projections against measured data and reduces noise.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-04:c2": {
      "prompt": "In a training series, the display field of view decreases while the matrix stays the same. What happens to pixel size and spatial resolution?",
      "options": {
        "option:rtg-2026:s-tc:aula-04:c2:a": "Larger pixel and lower spatial resolution",
        "option:rtg-2026:s-tc:aula-04:c2:b": "Larger pixel and higher spatial resolution",
        "option:rtg-2026:s-tc:aula-04:c2:c": "Smaller pixel and higher spatial resolution",
        "option:rtg-2026:s-tc:aula-04:c2:d": "Smaller pixel and lower spatial resolution"
      },
      "feedback": {
        "correct": "Right. With the same matrix, a smaller field of view produces smaller pixels and higher spatial resolution.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-05:c1": {
      "prompt": "At the training reception desk, Ms. Marta mentions she just drank coffee, even though her prep instructions called for fasting. What is your role?",
      "options": {
        "option:rtg-2026:s-tc:aula-05:c1:a": "Cancel the exam and reschedule it for another day",
        "option:rtg-2026:s-tc:aula-05:c1:b": "Proceed, since coffee does not count as a real meal",
        "option:rtg-2026:s-tc:aula-05:c1:c": "Ask her to wait one hour and then start the exam",
        "option:rtg-2026:s-tc:aula-05:c1:d": "Report what she said to the team before proceeding"
      },
      "feedback": {
        "correct": "Right. Fasting instructions come from the facility, and the team evaluates what to do with what she said.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-05:c2": {
      "prompt": "Right after a simulated injection, Mr. Alceu says his throat is swelling and it is hard to breathe. How do you classify this, and what do you do?",
      "options": {
        "option:rtg-2026:s-tc:aula-05:c2:a": "Mild sign: alert the team at the end of the session",
        "option:rtg-2026:s-tc:aula-05:c2:b": "Severe sign: call the team right away",
        "option:rtg-2026:s-tc:aula-05:c2:c": "Severe sign: have him breathe slowly and wait",
        "option:rtg-2026:s-tc:aula-05:c2:d": "Delayed reaction: advise him to see a physician later"
      },
      "feedback": {
        "correct": "Right. Both signs are severe. Managing the reaction belongs to the team; calling right away is yours.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-06:c1": {
      "prompt": "A classmate says they know the protocols by heart and writing them down wastes time. What does a department need to maintain?",
      "options": {
        "option:rtg-2026:s-tc:aula-06:c1:a": "Protocols kept only in senior staff memory",
        "option:rtg-2026:s-tc:aula-06:c1:b": "Protocols stored only with department leadership",
        "option:rtg-2026:s-tc:aula-06:c1:c": "Written, up-to-date, accessible protocols",
        "option:rtg-2026:s-tc:aula-06:c1:d": "Protocols written only for contrast exams"
      },
      "feedback": {
        "correct": "Right. Procedures stay written, current, and accessible to everyone on the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-06:c2": {
      "prompt": "Why does limiting the scan range to the ordered region count as optimization?",
      "options": {
        "option:rtg-2026:s-tc:aula-06:c2:a": "Because scan length enters into DLP",
        "option:rtg-2026:s-tc:aula-06:c2:b": "Because a shorter range lowers slice noise",
        "option:rtg-2026:s-tc:aula-06:c2:c": "Because a shorter range changes the kernel",
        "option:rtg-2026:s-tc:aula-06:c2:d": "Because a shorter range removes the need for a protocol"
      },
      "feedback": {
        "correct": "Right. For the same CTDIvol, shorter scan length produces a lower DLP.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-07:c1": {
      "prompt": "A thick-slice training series shows shading at the border of a dense structure, likely partial volume. According to the lesson, which series tends to show less of this effect?",
      "options": {
        "option:rtg-2026:s-tc:aula-07:c1:a": "A series with thinner slices",
        "option:rtg-2026:s-tc:aula-07:c1:b": "A series with thicker slices",
        "option:rtg-2026:s-tc:aula-07:c1:c": "A series with a narrower window",
        "option:rtg-2026:s-tc:aula-07:c1:d": "A series with a larger field of view"
      },
      "feedback": {
        "correct": "Right. Fewer tissues per voxel means less partial volume, at the cost of more noise. Changing technique belongs to the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-07:c2": {
      "prompt": "When you spot an artifact, why do you avoid writing that the patient has an abnormality?",
      "options": {
        "option:rtg-2026:s-tc:aula-07:c2:a": "Because artifacts never occur on real scans",
        "option:rtg-2026:s-tc:aula-07:c2:b": "Because artifacts exist only on axial slices",
        "option:rtg-2026:s-tc:aula-07:c2:c": "Because some artifacts can mimic disease",
        "option:rtg-2026:s-tc:aula-07:c2:d": "Because artifacts always vanish when changing the window"
      },
      "feedback": {
        "correct": "Right. That is why you describe the appearance and bring it to the team without naming disease.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-08:c1": {
      "prompt": "Which note works best as a justification when comparing two training series?",
      "options": {
        "option:rtg-2026:s-tc:aula-08:c1:a": "Series B looked bad on a few slices; better redo everything before shift end",
        "option:rtg-2026:s-tc:aula-08:c1:b": "Series B, slices 40 to 52: dark bands between bones; likely hardening; requesting review",
        "option:rtg-2026:s-tc:aula-08:c1:c": "Series B shows bone abnormality on slices 40 to 52; logged as a finding in the record",
        "option:rtg-2026:s-tc:aula-08:c1:d": "Series B looks fine enough; switched the window and archived it without telling the team"
      },
      "feedback": {
        "correct": "Right. Series, slices, appearance, likely source, and request: another person can verify that note.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-08:c2": {
      "prompt": "Two series have identical CTDIvol, DLP, slice thickness, and kernel. Series B has less noise, and the report lists different reconstruction methods. What explains the difference?",
      "options": {
        "option:rtg-2026:s-tc:aula-08:c2:a": "Filtered back projection on Series B",
        "option:rtg-2026:s-tc:aula-08:c2:b": "Higher mAs during Series B's scan",
        "option:rtg-2026:s-tc:aula-08:c2:c": "A wider display window on Series B",
        "option:rtg-2026:s-tc:aula-08:c2:d": "Iterative reconstruction on Series B"
      },
      "feedback": {
        "correct": "Right. With acquisition unchanged, the reconstruction method is what remains, and iterative reconstruction reduces noise.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-tc:aula-01": {
      "hook": "Complete the sentence: in the axial convention, the viewer stands at the ... of the table.",
      "guided": {
        "prompt": "Where does the viewer look from in the axial series convention?",
        "options": {
          "option:rtg-2026:s-tc:aula-01:rg:a": "From the head of the table",
          "option:rtg-2026:s-tc:aula-01:rg:b": "From the patient's right side",
          "option:rtg-2026:s-tc:aula-01:rg:c": "From the foot of the table",
          "option:rtg-2026:s-tc:aula-01:rg:d": "From directly above the patient"
        },
        "feedback": {
          "correct": "Right. Looking from the feet toward the head puts the patient's right side on the left of the screen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a training scenario, another mock patient walks into the imaging room to sit and wait while the first is on the table. What does the room rule require?",
        "options": {
          "option:rtg-2026:s-tc:aula-01:rt:a": "They can stay if they wear a protective apron",
          "option:rtg-2026:s-tc:aula-01:rt:b": "They can stay if they sit far from the gantry",
          "option:rtg-2026:s-tc:aula-01:rt:c": "They cannot stay: alert the team",
          "option:rtg-2026:s-tc:aula-01:rt:d": "They can stay if the exposure is very short"
        },
        "feedback": {
          "correct": "Right. Another patient is treated as a member of the public and waits outside where the facility designates. Alert the team to arrange waiting.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-02": {
      "hook": "Complete the sentence: pitch is table travel per rotation divided by beam ...",
      "guided": {
        "prompt": "What goes in the denominator of pitch?",
        "options": {
          "option:rtg-2026:s-tc:aula-02:rg:a": "Table thickness",
          "option:rtg-2026:s-tc:aula-02:rg:b": "Rotation time",
          "option:rtg-2026:s-tc:aula-02:rg:c": "Tube current value",
          "option:rtg-2026:s-tc:aula-02:rg:d": "Beam width"
        },
        "feedback": {
          "correct": "Right. Pitch equals table travel per rotation divided by beam width.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "You paint a wall with a roller, advancing less than the roller's width on each pass. Which CT situation matches this?",
        "options": {
          "option:rtg-2026:s-tc:aula-02:rt:a": "Pitch above 1, with no overlap",
          "option:rtg-2026:s-tc:aula-02:rt:b": "Pitch below 1, with overlap",
          "option:rtg-2026:s-tc:aula-02:rt:c": "Pitch equal to 1, with no overlap",
          "option:rtg-2026:s-tc:aula-02:rt:d": "Pitch of zero, with a stationary table"
        },
        "feedback": {
          "correct": "Right. Because each pass advances less than the roller's width, the strips overlap, just like pitch below 1.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-03": {
      "hook": "Complete the sentence: with higher mAs and everything else equal, image noise ...",
      "guided": {
        "prompt": "With higher mAs and everything else unchanged, what does image noise do?",
        "options": {
          "option:rtg-2026:s-tc:aula-03:rg:a": "It increases",
          "option:rtg-2026:s-tc:aula-03:rg:b": "It decreases",
          "option:rtg-2026:s-tc:aula-03:rg:c": "It stays unchanged",
          "option:rtg-2026:s-tc:aula-03:rg:d": "It disappears completely"
        },
        "feedback": {
          "correct": "Right. More photons reach the detector so noise drops, while dose goes up.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a phone, a low-light photo looks grainy; with more light, the graininess drops. Which CT relationship works the same way?",
        "options": {
          "option:rtg-2026:s-tc:aula-03:rt:a": "Thinner slices give less noise, like bright light",
          "option:rtg-2026:s-tc:aula-03:rt:b": "Wider window sends fewer photons to the detector",
          "option:rtg-2026:s-tc:aula-03:rt:c": "Higher kV makes iodine more visible on the image",
          "option:rtg-2026:s-tc:aula-03:rt:d": "More photons give less noise, as with higher mAs"
        },
        "feedback": {
          "correct": "Right. In both cases, more signal reaching the sensor makes the image less grainy.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-04": {
      "hook": "Complete the sentence: a smooth kernel gives less noise and less ...",
      "guided": {
        "prompt": "What does a smooth kernel give up in exchange for less noise?",
        "options": {
          "option:rtg-2026:s-tc:aula-04:rg:a": "Radiation dose",
          "option:rtg-2026:s-tc:aula-04:rg:b": "Iodine contrast",
          "option:rtg-2026:s-tc:aula-04:rg:c": "Detail",
          "option:rtg-2026:s-tc:aula-04:rg:d": "Number of slices"
        },
        "feedback": {
          "correct": "Right. That is the kernel trade-off: less noise means lower spatial resolution.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A photo app has a smoothing filter and a sharpening filter. On the same photo, the sharpening filter enhances edges and also brings out grain. Which CT feature is this most like?",
        "options": {
          "option:rtg-2026:s-tc:aula-04:rt:a": "A sharp kernel",
          "option:rtg-2026:s-tc:aula-04:rt:b": "A smooth kernel",
          "option:rtg-2026:s-tc:aula-04:rt:c": "A higher pitch",
          "option:rtg-2026:s-tc:aula-04:rt:d": "Higher mAs during the scan"
        },
        "feedback": {
          "correct": "Right. Just like that filter, a sharp kernel enhances fine detail and makes the background grainier.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-05": {
      "hook": "Complete the sentence: a prior contrast reaction is the strongest risk ...",
      "guided": {
        "prompt": "The chart lists a prior contrast reaction. What does that information represent?",
        "options": {
          "option:rtg-2026:s-tc:aula-05:rg:a": "A detail unrelated to iodinated contrast",
          "option:rtg-2026:s-tc:aula-05:rg:b": "A reaction that never happens again",
          "option:rtg-2026:s-tc:aula-05:rg:c": "The strongest risk factor for a repeat reaction",
          "option:rtg-2026:s-tc:aula-05:rg:d": "A reason to increase the injection rate"
        },
        "feedback": {
          "correct": "Right. That is why it must reach the team before the exam moves forward.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "One day after a simulated contrast exam, the patient calls the department and says a skin rash appeared. You answer the training call. What do you do?",
        "options": {
          "option:rtg-2026:s-tc:aula-05:rt:a": "Note the report and pass it to the team right away",
          "option:rtg-2026:s-tc:aula-05:rt:b": "Say it is impossible because a full day has passed",
          "option:rtg-2026:s-tc:aula-05:rt:c": "Recommend an ointment and end the phone call",
          "option:rtg-2026:s-tc:aula-05:rt:d": "Ask them to wait until their next clinic visit"
        },
        "feedback": {
          "correct": "Right. A skin rash can appear hours or days later. The team guides the patient using your report.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-06": {
      "hook": "Complete the sentence: choosing the protocol belongs to the team; in this simulation, your role is to ...",
      "guided": {
        "prompt": "In simulation, what is your role regarding the protocol?",
        "options": {
          "option:rtg-2026:s-tc:aula-06:rg:a": "Choose the right protocol from the order",
          "option:rtg-2026:s-tc:aula-06:rg:b": "Adjust the contrast phase timing",
          "option:rtg-2026:s-tc:aula-06:rg:c": "Adapt the protocol to the patient",
          "option:rtg-2026:s-tc:aula-06:rg:d": "Verify and report discrepancies to the team"
        },
        "feedback": {
          "correct": "Right. You compare what is on the console with the protocol and flag anything that does not match.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a radiography room on clinical rotation, the posted technique chart differs from what a colleague does from memory. Nothing looks wrong on the image. What do you do?",
        "options": {
          "option:rtg-2026:s-tc:aula-06:rt:a": "Copy the colleague's habit, since they have more experience",
          "option:rtg-2026:s-tc:aula-06:rt:b": "Bring the difference to supervision without blaming anyone",
          "option:rtg-2026:s-tc:aula-06:rt:c": "Edit the posted chart so it matches the colleague",
          "option:rtg-2026:s-tc:aula-06:rt:d": "Let it go as long as the image looks acceptable"
        },
        "feedback": {
          "correct": "Right. Work follows written department protocols, and anything that may affect quality gets reported so supervision can clarify.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-07": {
      "hook": "Complete the sentence: rings on the image usually point to a faulty ... element.",
      "guided": {
        "prompt": "Where is the likely cause of ring artifacts on an image?",
        "options": {
          "option:rtg-2026:s-tc:aula-07:rg:a": "In the detector",
          "option:rtg-2026:s-tc:aula-07:rg:b": "In the patient table",
          "option:rtg-2026:s-tc:aula-07:rg:c": "In the display window",
          "option:rtg-2026:s-tc:aula-07:rg:d": "In the patient's apron"
        },
        "feedback": {
          "correct": "Right. A faulty or misaligned detector element is the cause taught here. Evaluation is a technical task.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Every photo from a phone shows the exact same smudge in the same spot, regardless of the scene. By analogy with ring artifacts, what does that pattern suggest?",
        "options": {
          "option:rtg-2026:s-tc:aula-07:rt:a": "The flaw is in each photographed scene",
          "option:rtg-2026:s-tc:aula-07:rt:b": "The smudge depends on each photo's lighting",
          "option:rtg-2026:s-tc:aula-07:rt:c": "The smudge disappears if you adjust screen brightness",
          "option:rtg-2026:s-tc:aula-07:rt:d": "The flaw is in the device, not the scene"
        },
        "feedback": {
          "correct": "Right. A pattern repeating across different scenes points to the device, just like rings across different patients.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-08": {
      "hook": "Complete the sentence: display and reconstruction use already ... data.",
      "guided": {
        "prompt": "Which difference between series does not require a new exposure?",
        "options": {
          "option:rtg-2026:s-tc:aula-08:rg:a": "Higher mAs during the scan",
          "option:rtg-2026:s-tc:aula-08:rg:b": "A longer scan range",
          "option:rtg-2026:s-tc:aula-08:rg:c": "Another window or plane",
          "option:rtg-2026:s-tc:aula-08:rg:d": "Another contrast phase"
        },
        "feedback": {
          "correct": "Right. Both come from data already measured, with no new scan.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On clinical rotation, a classmate says: \"I finished this unit in the app, so I can run the CT scanner on my own now.\" Which response matches what this unit trained?",
        "options": {
          "option:rtg-2026:s-tc:aula-08:rt:a": "No: operating requires training and supervision",
          "option:rtg-2026:s-tc:aula-08:rt:b": "Yes, as long as you follow protocols from memory",
          "option:rtg-2026:s-tc:aula-08:rt:c": "Yes, if the very first image comes out clear",
          "option:rtg-2026:s-tc:aula-08:rt:d": "Yes, since you already know the main artifacts"
        },
        "feedback": {
          "correct": "Right. This unit trains reasoning on text descriptions. Live operation requires formal training and department supervision.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
