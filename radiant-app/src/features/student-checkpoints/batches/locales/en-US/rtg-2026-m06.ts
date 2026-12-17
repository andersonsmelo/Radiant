// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M06_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m06",
  "unitId": "unit:rtg-2026:m06",
  "contentVersion": "rtg-2026-m06-v1",
  "locale": "en-US",
  "materialSha256": "0c52bde39a01b0b87d0721c5ac2c6bad9919f8ab9717b90ccab3e0e9897235fa",
  "presentation": {
    "title": "Geometry, Technique, and Image Quality",
    "description": "From source, object, and detector geometry to image evaluation: how distance, alignment, exposure, field size, and motion change quality and when to call the team.",
    "unitTitle": "Geometry, Technique, and Image Quality",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Geometry, Technique, and Image Quality."
    }
  },
  "activities": {
    "activity:rtg-2026:m06:aula-01": {
      "step:rtg-2026:m06:aula-01:abertura": {
        "kind": "presentation",
        "title": "Source, Object, and Detector",
        "body": "Predict how the distances between the source, object, and detector affect projection size and beam intensity.",
        "dialogue": {
          "setting": "Teaching lab, projection geometry station",
          "lines": [
            {
              "text": "I raised the test block farther from the detector, and its shadow got bigger. The block itself didn't grow, did it?"
            },
            {
              "text": "Same block. In the imaging room, we keep track of where the tube, the object, and the detector are."
            },
            {
              "text": "Three positions, two distances. Which one did you change, Duda?"
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-01:conceito": {
        "kind": "presentation",
        "title": "How the beam spreads",
        "body": "The x-ray beam spreads from a small area in the tube called the focal spot. This divergence magnifies the object. Increasing the object-to-image-receptor distance (OID) increases magnification. Increasing the source-to-image-receptor distance (SID) reduces magnification if the object stays put. A smaller focal spot helps show fine detail. For a point source, beam intensity follows the inverse-square law: it falls with the square of the distance. Use this simplified model to compare setups. Follow the exam protocol for technique and patient dose decisions.",
        "keyPoints": [
          "Move the object farther from the detector and its image grows.",
          "Move the source farther from the detector and magnification decreases.",
          "For a point source, intensity follows the inverse-square law."
        ]
      },
      "interaction:rtg-2026:m06:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the last unit, you followed an image from detector to archive. At which stage is the geometry of the source, object, and detector set?",
        "help": "At which stage are the tube and detector still involved in the imaging room?",
        "feedback": {
          "correct": "You set each position before exposure. Later stages work with the projection you already made.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the last unit, you followed an image from detector to archive. At which stage is the geometry of the source, object, and detector set?",
        "options": {
          "option:rtg-2026:m06:aula-01:i1:a": {
            "label": "During acquisition, before processing",
            "explanation": "You set each position before exposure. Later stages work with the projection you already made."
          },
          "option:rtg-2026:m06:aula-01:i1:b": {
            "label": "During processing, when you adjust contrast",
            "explanation": "Processing changes the image tones. The source, object, and detector stay where they were."
          },
          "option:rtg-2026:m06:aula-01:i1:c": {
            "label": "At display, when you select a window",
            "explanation": "Windowing changes what you see on screen. The projection already exists."
          },
          "option:rtg-2026:m06:aula-01:i1:d": {
            "label": "At archiving, when you send it to PACS",
            "explanation": "Archiving stores and distributes the image. Think back to where the projection forms."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the model, the source and detector stay put. You move the object away from the detector and toward the source. What happens to the projection?",
        "help": "Trace the two rays that run past the object's edges to the detector.",
        "feedback": {
          "correct": "The beam spreads farther beyond the object before it reaches the detector. That makes the projection larger in this model.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the model, the source and detector stay put. You move the object away from the detector and toward the source. What happens to the projection?",
        "options": {
          "option:rtg-2026:m06:aula-01:i2:a": {
            "label": "The projection gets smaller",
            "explanation": "Moving the object toward the detector would make the projection smaller. Check which way the object moved."
          },
          "option:rtg-2026:m06:aula-01:i2:b": {
            "label": "The projection gets larger",
            "explanation": "The beam spreads farther beyond the object before it reaches the detector. That makes the projection larger in this model."
          },
          "option:rtg-2026:m06:aula-01:i2:c": {
            "label": "The projection stays the same size",
            "explanation": "That would happen with a parallel beam. Here, the beam spreads from the focal spot."
          },
          "option:rtg-2026:m06:aula-01:i2:d": {
            "label": "The projection just gets darker",
            "explanation": "This model is about projection size. Look at how the beam spreads beyond the object."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each change to its effect in this simplified point-source model.",
        "help": "Does each change affect size, edge sharpness, or how much radiation arrives?",
        "feedback": {
          "correct": "Distances affect size, the focal spot affects sharpness, and intensity follows the inverse-square law.",
          "incorrect": "Check which effects concern size, sharpness, or intensity. Both distances affect magnification."
        },
        "prompt": "Match each change to its effect in this simplified point-source model.",
        "pairs": {
          "pair:rtg-2026:m06:aula-01:i3:1": {
            "left": "Move the object away from the detector",
            "right": "More magnification"
          },
          "pair:rtg-2026:m06:aula-01:i3:2": {
            "left": "Move the source away from the detector",
            "right": "Less magnification"
          },
          "pair:rtg-2026:m06:aula-01:i3:3": {
            "left": "Use a smaller focal spot",
            "right": "Sharper edges"
          },
          "pair:rtg-2026:m06:aula-01:i3:4": {
            "left": "Double the distance from the source",
            "right": "Intensity falls to one-quarter"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: In this model, what happens to the radiation reaching the detector?",
        "help": "The tube output is the same. What happens to the area it covers as the detector gets farther away?",
        "feedback": {
          "correct": "The beam spreads over a larger area, so less radiation reaches each point. In practice, follow the facility's protocol for any technique adjustment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In this model, what happens to the radiation reaching the detector?",
        "context": "At the lab station, Caio moves the source farther from the detector to reduce magnification of the test block. The block and detector stay put. The exposure factors stay the same.",
        "options": {
          "option:rtg-2026:m06:aula-01:i4:a": {
            "label": "It increases because the beam is straighter",
            "explanation": "A beam that appears less spread out doesn't mean more radiation arrives. Think about intensity and distance."
          },
          "option:rtg-2026:m06:aula-01:i4:b": {
            "label": "It stays the same because the exposure factors stay the same",
            "explanation": "The exposure factors determine what leaves the tube. How much reaches the detector also depends on distance."
          },
          "option:rtg-2026:m06:aula-01:i4:c": {
            "label": "It decreases because the source is farther away",
            "explanation": "The beam spreads over a larger area, so less radiation reaches each point. In practice, follow the facility's protocol for any technique adjustment."
          },
          "option:rtg-2026:m06:aula-01:i4:d": {
            "label": "It doubles because magnification decreased",
            "explanation": "Magnification and intensity change in different ways. Check what the inverse-square law says about distance."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two identical objects sit in the same beam, one against the detector and one a few centimeters above it. How do they appear in the projection?",
        "help": "Think about the distance between each object and the detector.",
        "feedback": {
          "correct": "The object farther from the detector projects larger. That's why depth can make size hard to judge on a radiograph.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two identical objects sit in the same beam, one against the detector and one a few centimeters above it. How do they appear in the projection?",
        "options": {
          "option:rtg-2026:m06:aula-01:i5:a": {
            "label": "They look the same because they're the same size",
            "explanation": "The objects are the same size, but their positions in the beam affect the projection."
          },
          "option:rtg-2026:m06:aula-01:i5:b": {
            "label": "The upper object looks smaller",
            "explanation": "That would happen with a converging beam. This beam spreads from the focal spot."
          },
          "option:rtg-2026:m06:aula-01:i5:c": {
            "label": "Only the lower object appears",
            "explanation": "The beam passes through both objects and projects both. Look for a difference in size."
          },
          "option:rtg-2026:m06:aula-01:i5:d": {
            "label": "The upper object looks larger",
            "explanation": "The object farther from the detector projects larger. That's why depth can make size hard to judge on a radiograph."
          }
        }
      },
      "step:rtg-2026:m06:aula-01:fecho": {
        "kind": "presentation",
        "title": "Check geometry before exposure",
        "body": "You can now predict how moving the source, object, or detector affects projection size and beam intensity. You can also explain why a smaller focal spot sharpens edges. Use these relationships to compare setups, and follow the facility's protocol to choose technique.",
        "dialogue": {
          "lines": [
            {
              "text": "Start with the setup before you look at the image. It already tells you half the story."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-02": {
      "step:rtg-2026:m06:aula-02:abertura": {
        "kind": "presentation",
        "title": "Projection and Distortion",
        "body": "Compare the alignment of the beam, object, and detector to predict whether a projection will lengthen or shorten.",
        "dialogue": {
          "setting": "Simulation room, exam table",
          "lines": [
            {
              "text": "The same practice bone looks long in one projection and short in the other. Did someone swap it out?"
            },
            {
              "text": "Same bone. We changed its angle and the tube angle relative to the detector."
            },
            {
              "text": "Describe the setup before you look at the result. Which parts were parallel? Which were perpendicular?"
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-02:conceito": {
        "kind": "presentation",
        "title": "Parallel and perpendicular",
        "body": "Distortion misrepresents an object's size or shape. Magnification is the size distortion from the last lesson. Shape distortion comes from misalignment. In the reference setup, the object is parallel to the detector and the central ray is perpendicular to both. Tilt the object while keeping the ray perpendicular to the detector, and the projection foreshortens. Angle the tube so the ray is perpendicular to the tilted object while the detector stays in place, and the projection tends to elongate. Distortion also increases at the beam edges, where rays arrive at more oblique angles. Use these simplified models to compare geometry. Follow the protocol for technique.",
        "keyPoints": [
          "Reference setup: object parallel to the detector and central ray perpendicular to both.",
          "Tilted object and an unangled beam: foreshortening.",
          "Shape distortion increases away from the center of the beam."
        ]
      },
      "interaction:rtg-2026:m06:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the last lesson, what happened to the projection when you moved the object farther from the detector?",
        "help": "Remember how Duda's test block cast a bigger shadow.",
        "feedback": {
          "correct": "Increasing the object-to-detector distance increases magnification. That's size distortion.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the last lesson, what happened to the projection when you moved the object farther from the detector?",
        "options": {
          "option:rtg-2026:m06:aula-02:i1:a": {
            "label": "It got smaller than the actual object",
            "explanation": "That would require a converging beam. This beam spreads from the focal spot."
          },
          "option:rtg-2026:m06:aula-02:i1:b": {
            "label": "It got larger than the actual object",
            "explanation": "Increasing the object-to-detector distance increases magnification. That's size distortion."
          },
          "option:rtg-2026:m06:aula-02:i1:c": {
            "label": "It stayed the size of the actual object",
            "explanation": "The projected size approaches actual size when the object sits against the detector."
          },
          "option:rtg-2026:m06:aula-02:i1:d": {
            "label": "It moved to the opposite side of the center",
            "explanation": "That distance doesn't change the side. Think about what it does to size."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A rod is tilted relative to the detector. The central ray stays perpendicular to the detector. What happens to the projected length?",
        "help": "Imagine looking straight down at a ruler with one end raised.",
        "feedback": {
          "correct": "With the ray perpendicular to the detector, the tilted rod projects a shorter length in this model.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A rod is tilted relative to the detector. The central ray stays perpendicular to the detector. What happens to the projected length?",
        "options": {
          "option:rtg-2026:m06:aula-02:i2:a": {
            "label": "It is longer than the rod due to elongation",
            "explanation": "Elongation is the tendency when you angle the tube to match the object. Here the beam stays perpendicular to the detector."
          },
          "option:rtg-2026:m06:aula-02:i2:b": {
            "label": "It is the same length with no distortion",
            "explanation": "Preserving the rod's shape would require it to be parallel to the detector."
          },
          "option:rtg-2026:m06:aula-02:i2:c": {
            "label": "It is shorter than the rod due to foreshortening",
            "explanation": "With the ray perpendicular to the detector, the tilted rod projects a shorter length in this model."
          },
          "option:rtg-2026:m06:aula-02:i2:d": {
            "label": "It appears twice in the image",
            "explanation": "A single exposure projects the rod once. The length changes."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each setup to its expected projection.",
        "help": "Think of a ruler's shadow. What changes when you tilt the ruler? What changes when you tilt the flashlight?",
        "feedback": {
          "correct": "You've matched each setup to its effect. In the reference setup, the object and detector are parallel.",
          "incorrect": "Recheck the angles. An unangled beam foreshortens a tilted object. Angling the tube to follow the object tends to elongate it."
        },
        "prompt": "Match each setup to its expected projection.",
        "pairs": {
          "pair:rtg-2026:m06:aula-02:i3:1": {
            "left": "Parallel object, perpendicular central ray",
            "right": "Shape closest to the object"
          },
          "pair:rtg-2026:m06:aula-02:i3:2": {
            "left": "Tilted object, unangled beam",
            "right": "Foreshortening"
          },
          "pair:rtg-2026:m06:aula-02:i3:3": {
            "left": "Ray perpendicular to the tilted object",
            "right": "Elongation"
          },
          "pair:rtg-2026:m06:aula-02:i3:4": {
            "left": "Object near the edge of the beam",
            "right": "More shape distortion than at the center"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before any exposure?",
        "help": "Does the setup match the guide? Who decides how to proceed if there's a difference?",
        "feedback": {
          "correct": "The setup differs from the guide. Describe what prevents alignment and ask for help before continuing the simulation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before any exposure?",
        "context": "In the simulation, the positioning guide calls for the manikin's forearm to lie parallel to the detector. The elbow is fixed in flexion, so the forearm tilts. Duda suggests angling the tube until the beam is perpendicular to the forearm and taking the exposure.",
        "options": {
          "option:rtg-2026:m06:aula-02:i4:a": {
            "label": "Expose with the tube unangled and tell the team afterward",
            "explanation": "Exposing first skips the positioning check. An unangled beam tends to foreshorten the tilted forearm."
          },
          "option:rtg-2026:m06:aula-02:i4:b": {
            "label": "Follow the suggestion and estimate the tube angle",
            "explanation": "Angling the tube on your own changes the prescribed geometry and tends to elongate the projection."
          },
          "option:rtg-2026:m06:aula-02:i4:c": {
            "label": "Force the elbow until the forearm lies flat",
            "explanation": "Forcing a joint is unsafe. Pause and ask for help when you encounter a positioning limitation."
          },
          "option:rtg-2026:m06:aula-02:i4:d": {
            "label": "Pause, describe the limitation, and call Prof. Lia",
            "explanation": "The setup differs from the guide. Describe what prevents alignment and ask for help before continuing the simulation."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two identical spheres are projected, one at the center of the beam and one near the edge of the field. What happens to the sphere at the edge?",
        "help": "Compare the direction of a ray through the center with one near the edge.",
        "feedback": {
          "correct": "Rays near the edge arrive at more oblique angles, so they distort the shape more than rays at the center.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two identical spheres are projected, one at the center of the beam and one near the edge of the field. What happens to the sphere at the edge?",
        "options": {
          "option:rtg-2026:m06:aula-02:i5:a": {
            "label": "Its projected shape tends to distort",
            "explanation": "Rays near the edge arrive at more oblique angles, so they distort the shape more than rays at the center."
          },
          "option:rtg-2026:m06:aula-02:i5:b": {
            "label": "Nothing changes because the spheres are identical",
            "explanation": "Identical objects can project differently depending on where they sit in the beam."
          },
          "option:rtg-2026:m06:aula-02:i5:c": {
            "label": "It appears as a mirror image",
            "explanation": "Beam divergence changes the projected shape without reversing it left to right."
          },
          "option:rtg-2026:m06:aula-02:i5:d": {
            "label": "It shows how much dose it received",
            "explanation": "Projected shape doesn't measure dose. Compare the angles at which the rays arrive."
          }
        }
      },
      "step:rtg-2026:m06:aula-02:fecho": {
        "kind": "presentation",
        "title": "Describe the setup first",
        "body": "Compare alignments to predict whether a projection will foreshorten, elongate, or otherwise distort. If the setup differs from the positioning guide, describe the difference and ask for help before changing the angle.",
        "dialogue": {
          "lines": [
            {
              "text": "When I'm unsure, I say it out loud. Parallel to what? Perpendicular to what?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-03": {
      "step:rtg-2026:m06:aula-03:abertura": {
        "kind": "presentation",
        "title": "Exposure Factors",
        "body": "Predict how kVp and mAs affect the image and recognize the limits of the simulation.",
        "dialogue": {
          "setting": "Teaching lab, simulator control panel",
          "lines": [
            {
              "text": "I turned up the mAs in the simulator, and the image looks great. Is more always better?"
            },
            {
              "text": "Digital processing can make the image look good even when the exposure was higher than needed."
            },
            {
              "text": "If the image doesn't tell you, where can you check?"
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-03:conceito": {
        "kind": "presentation",
        "title": "What the controls change",
        "body": "Kilovoltage peak (kVp) affects beam energy. Higher kVp increases penetration and generally decreases contrast. The tube current-time product (mAs) affects how much radiation is produced. With too little mAs, noise makes the image look grainy. Processing adjusts brightness, so a digital image can look excellent even with excess exposure. Check the equipment's exposure index and follow the facility's technique chart. Lowering kVp can require more mAs to maintain detector signal. The simulator illustrates trends. Use the facility's protocol for technique and dose decisions.",
        "keyPoints": [
          "kVp affects beam energy, penetration, and contrast.",
          "mAs affects the amount of radiation and image noise.",
          "A good-looking digital image can hide excess exposure."
        ]
      },
      "interaction:rtg-2026:m06:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the last unit, you distinguished contrast, noise, and resolution. Which one describes the speckled look of a grainy image?",
        "help": "Which of these describes light and dark speckles with no pattern?",
        "feedback": {
          "correct": "Graininess is noise. This lesson connects it to the amount of radiation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the last unit, you distinguished contrast, noise, and resolution. Which one describes the speckled look of a grainy image?",
        "options": {
          "option:rtg-2026:m06:aula-03:i1:a": {
            "label": "Contrast, which is how adjacent shades differ",
            "explanation": "Contrast describes differences between tones. Speckling comes from random variation."
          },
          "option:rtg-2026:m06:aula-03:i1:b": {
            "label": "Resolution, which separates fine details",
            "explanation": "Resolution describes small details and edges. Graininess comes from variation in the signal."
          },
          "option:rtg-2026:m06:aula-03:i1:c": {
            "label": "Noise, which is random variation in the signal",
            "explanation": "Graininess is noise. This lesson connects it to the amount of radiation."
          },
          "option:rtg-2026:m06:aula-03:i1:d": {
            "label": "Geometry, which concerns projection alignment",
            "explanation": "Geometry changes size and shape. Graininess comes from the signal."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the simulator, you keep kVp fixed and reduce mAs substantially. What do you expect to see?",
        "help": "mAs affects the amount of radiation. What does an image look like when the detector gets too little signal?",
        "feedback": {
          "correct": "Fewer photons reach the detector, and random fluctuations become more visible. The simulator shows the trend.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the simulator, you keep kVp fixed and reduce mAs substantially. What do you expect to see?",
        "options": {
          "option:rtg-2026:m06:aula-03:i2:a": {
            "label": "A much lighter image, as with film",
            "explanation": "Film looked lighter with too little exposure. Digital processing adjusts brightness, so look for a different clue."
          },
          "option:rtg-2026:m06:aula-03:i2:b": {
            "label": "Larger structures from magnification",
            "explanation": "Magnification depends on distances. Changing mAs leaves those distances alone."
          },
          "option:rtg-2026:m06:aula-03:i2:c": {
            "label": "Longer edges from shape distortion",
            "explanation": "Shape distortion comes from alignment. Think about what mAs controls."
          },
          "option:rtg-2026:m06:aula-03:i2:d": {
            "label": "A grainier image with more noise",
            "explanation": "Fewer photons reach the detector, and random fluctuations become more visible. The simulator shows the trend."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each simulator change to its expected effect.",
        "help": "For each change, ask whether it affects beam energy or the amount of radiation.",
        "feedback": {
          "correct": "You distinguished beam energy from the amount of radiation. Digital processing can also hide excess exposure.",
          "incorrect": "Recheck which changes affect energy and which affect quantity. kVp affects penetration. mAs affects how many photons reach the detector."
        },
        "prompt": "Match each simulator change to its expected effect.",
        "pairs": {
          "pair:rtg-2026:m06:aula-03:i3:1": {
            "left": "Increase kVp",
            "right": "Greater penetration and generally lower contrast"
          },
          "pair:rtg-2026:m06:aula-03:i3:2": {
            "left": "Increase mAs",
            "right": "More radiation reaches the detector and noise decreases"
          },
          "pair:rtg-2026:m06:aula-03:i3:3": {
            "left": "Reduce mAs substantially",
            "right": "Grainier image"
          },
          "pair:rtg-2026:m06:aula-03:i3:4": {
            "left": "Processing adjusts the brightness",
            "right": "Excess exposure can go unnoticed on the image"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with that information?",
        "help": "Which reading can reveal excess exposure when image appearance can't? Who needs to know?",
        "feedback": {
          "correct": "A digital image can hide excess exposure. Describe the out-of-range exposure index and report it to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with that information?",
        "context": "The simulated image of a manikin looks excellent. The console's exposure index is well above the range specified in the protocol's technique chart. Duda says there's no need to mention it because the image looks good.",
        "options": {
          "option:rtg-2026:m06:aula-03:i4:a": {
            "label": "Describe what you found and notify your supervisor",
            "explanation": "A digital image can hide excess exposure. Describe the out-of-range exposure index and report it to the team."
          },
          "option:rtg-2026:m06:aula-03:i4:b": {
            "label": "Ignore it because the image looks excellent",
            "explanation": "A good-looking digital image can't establish that exposure was appropriate."
          },
          "option:rtg-2026:m06:aula-03:i4:c": {
            "label": "Repeat the exposure at a much lower mAs",
            "explanation": "Repeating on your own adds an exposure. You already have the image. The team needs to know about the index."
          },
          "option:rtg-2026:m06:aula-03:i4:d": {
            "label": "Delete the image so the index disappears",
            "explanation": "Deleting the image hides information the team needs to review the technique."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A classmate suggests lowering kVp substantially in every simulator protocol to reduce exposure. What change would typically be needed to maintain the same detector signal?",
        "help": "Does a lower-energy beam pass through the object more or less easily?",
        "feedback": {
          "correct": "With less penetration, you need more photons to maintain detector signal. This tends to increase exposure. Follow the facility's technique chart for kVp.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A classmate suggests lowering kVp substantially in every simulator protocol to reduce exposure. What change would typically be needed to maintain the same detector signal?",
        "options": {
          "option:rtg-2026:m06:aula-03:i5:a": {
            "label": "Lower mAs because the beam gets stronger",
            "explanation": "Lower kVp decreases beam intensity and penetration, so less signal reaches the detector."
          },
          "option:rtg-2026:m06:aula-03:i5:b": {
            "label": "Higher mAs because the beam is less penetrating",
            "explanation": "With less penetration, you need more photons to maintain detector signal. This tends to increase exposure. Follow the facility's technique chart for kVp."
          },
          "option:rtg-2026:m06:aula-03:i5:c": {
            "label": "No adjustment because the digital system compensates",
            "explanation": "Processing can adjust brightness. It can't create signal that never reached the detector."
          },
          "option:rtg-2026:m06:aula-03:i5:d": {
            "label": "More distance because the beam spreads less",
            "explanation": "kVp doesn't change how the beam spreads. Consider its effect on penetration."
          }
        }
      },
      "step:rtg-2026:m06:aula-03:fecho": {
        "kind": "presentation",
        "title": "Trends, not a recipe",
        "body": "You can now predict how kVp and mAs affect penetration, contrast, and noise. A good-looking digital image can hide excess exposure. Use the simulator to see trends and the facility's technique chart to select factors for an exam.",
        "dialogue": {
          "lines": [
            {
              "text": "The image is a start. Check the exposure index for the rest of the story."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-04": {
      "step:rtg-2026:m06:aula-04:abertura": {
        "kind": "presentation",
        "title": "Field Size, Collimation, and Scatter",
        "body": "Use a model to adjust the field so it includes the entire target with as little extra margin as possible.",
        "dialogue": {
          "setting": "Teaching station, 27 × 33 cm detector",
          "lines": [
            {
              "text": "This practice detector measures 27 × 33 cm. The center rectangle is our target. The field height stays fixed."
            },
            {
              "text": "Could I open the field all the way and crop the image later? Wouldn't that do the same thing?"
            },
            {
              "text": "Before you adjust it, predict what will happen to the area. Then we'll compare."
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-04:conceito": {
        "kind": "presentation",
        "title": "Narrow the field and keep the whole target",
        "body": "Collimation limits the area exposed to the beam. Less tissue in the primary beam produces less scatter radiation, which can improve image contrast. A field that's too wide includes unnecessary tissue. A field that's too narrow cuts off part of the target. Cropping after acquisition changes the display. It can't undo the exposure and can hide the original field size. This model shows relative area only. It doesn't calculate dose or scatter or set technique for a patient.",
        "keyPoints": [
          "Include the whole target with as little extra margin as possible.",
          "Collimation reduces the irradiated area and scatter.",
          "Cropping can't undo an exposure."
        ]
      },
      "interaction:rtg-2026:m06:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the last lesson, what did you learn about the appearance of a digital image made with more exposure than needed?",
        "help": "Think about what Caio said about good-looking digital images.",
        "feedback": {
          "correct": "Digital images can hide excess exposure. They can also hide how much area the beam covered.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the last lesson, what did you learn about the appearance of a digital image made with more exposure than needed?",
        "options": {
          "option:rtg-2026:m06:aula-04:i1:a": {
            "label": "It darkens and reveals excess exposure",
            "explanation": "Film darkened with excess exposure. Digital processing adjusts brightness."
          },
          "option:rtg-2026:m06:aula-04:i1:b": {
            "label": "It looks grainy and needs a repeat",
            "explanation": "Graininess can indicate low signal. That's the opposite of excess exposure."
          },
          "option:rtg-2026:m06:aula-04:i1:c": {
            "label": "It gets longer and changes shape",
            "explanation": "Alignment affects shape. The amount of exposure is a separate factor."
          },
          "option:rtg-2026:m06:aula-04:i1:d": {
            "label": "It can look great with no visible warning",
            "explanation": "Digital images can hide excess exposure. They can also hide how much area the beam covered."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The height stays fixed. The target fits completely inside the field with room on both sides. You narrow the field without cutting off the target. What happens to the field area?",
        "help": "A rectangle's area depends on two dimensions. Which one did you change?",
        "feedback": {
          "correct": "With the height fixed, narrowing the field decreases its area. This result applies to this model.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The height stays fixed. The target fits completely inside the field with room on both sides. You narrow the field without cutting off the target. What happens to the field area?",
        "options": {
          "option:rtg-2026:m06:aula-04:i2:a": {
            "label": "It decreases",
            "explanation": "With the height fixed, narrowing the field decreases its area. This result applies to this model."
          },
          "option:rtg-2026:m06:aula-04:i2:b": {
            "label": "It increases",
            "explanation": "The area would increase if you opened the field wider."
          },
          "option:rtg-2026:m06:aula-04:i2:c": {
            "label": "It stays the same",
            "explanation": "The height stays fixed, but the width still affects the area."
          },
          "option:rtg-2026:m06:aula-04:i2:d": {
            "label": "It tells you the dose",
            "explanation": "This model shows relative area. It doesn't calculate dose."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for adjusting the field in this model in order.",
        "help": "What do you need to know before changing the opening? What do you check after each step?",
        "feedback": {
          "correct": "You predicted the effect before making an adjustment and checked coverage at each step. That's the habit this exercise builds.",
          "incorrect": "Remember to predict the effect and check the target. Locate, predict, narrow, check, and confirm."
        },
        "prompt": "Put the steps for adjusting the field in this model in order.",
        "items": {
          "item:rtg-2026:m06:aula-04:i3:4": "Check that the whole target is still in the field",
          "item:rtg-2026:m06:aula-04:i3:1": "Locate the target and its edges",
          "item:rtg-2026:m06:aula-04:i3:5": "Confirm the adjustment and read the relative area",
          "item:rtg-2026:m06:aula-04:i3:2": "Predict what will happen to the area",
          "item:rtg-2026:m06:aula-04:i3:3": "Reduce the width one step at a time"
        }
      },
      "interaction:rtg-2026:m06:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which adjustment makes sense in this model?",
        "help": "Change the width one step at a time and check whether the complete target fits.",
        "feedback": {
          "correct": "Include the whole target and avoid opening the field any farther than necessary.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which adjustment makes sense in this model?",
        "context": "At the lab station, you narrowed the field until the target's right edge was outside it. The model shows the smallest relative area of the session. Duda suggests using the crop tool to recover the missing part.",
        "options": {
          "option:rtg-2026:m06:aula-04:i4:a": {
            "label": "Narrow the field further to reduce its area",
            "explanation": "Narrowing it further would leave more of the target outside the field."
          },
          "option:rtg-2026:m06:aula-04:i4:b": {
            "label": "Widen the field until the whole target fits",
            "explanation": "Include the whole target and avoid opening the field any farther than necessary."
          },
          "option:rtg-2026:m06:aula-04:i4:c": {
            "label": "Leave it as is because the area is smallest",
            "explanation": "A smaller area doesn't help if part of the target is missing."
          },
          "option:rtg-2026:m06:aula-04:i4:d": {
            "label": "Use the crop tool later to recover the missing part",
            "explanation": "Cropping can't recover a part of the target that the beam didn't include."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Another image is acquired with a field much wider than the target. The edges are cropped afterward. What can't someone tell from the cropped image alone?",
        "help": "What do the original image edges tell you about acquisition?",
        "feedback": {
          "correct": "Cropping hides the field boundaries. The beam covered a larger area than the cropped image shows.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Another image is acquired with a field much wider than the target. The edges are cropped afterward. What can't someone tell from the cropped image alone?",
        "options": {
          "option:rtg-2026:m06:aula-04:i5:a": {
            "label": "The brightness setting used for display",
            "explanation": "Brightness is still visible and adjustable on the display."
          },
          "option:rtg-2026:m06:aula-04:i5:b": {
            "label": "The name of the protocol",
            "explanation": "The protocol is recorded in the exam data. The edges don't carry that information."
          },
          "option:rtg-2026:m06:aula-04:i5:c": {
            "label": "The actual size of the exposed field",
            "explanation": "Cropping hides the field boundaries. The beam covered a larger area than the cropped image shows."
          },
          "option:rtg-2026:m06:aula-04:i5:d": {
            "label": "The target's position on the detector",
            "explanation": "The target is still visible. Cropping removes the edges of the exposed field."
          }
        }
      },
      "step:rtg-2026:m06:aula-04:fecho": {
        "kind": "presentation",
        "title": "Less area with full target coverage",
        "body": "You adjusted the field to cover the whole target with less margin and distinguished collimation from cropping. This model shows relative area only. It doesn't calculate dose or scatter or set technique for a patient.",
        "dialogue": {
          "lines": [
            {
              "text": "You control the beam with collimation before exposure. Afterward, you can only change the display."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-05": {
      "step:rtg-2026:m06:aula-05:abertura": {
        "kind": "presentation",
        "title": "Motion, Sharpness, and Repeat Exposures",
        "body": "Recognize motion blur, identify a likely cause, and work with the team before repeating an exposure.",
        "dialogue": {
          "setting": "Simulation room, end of the shift",
          "lines": [
            {
              "text": "I coughed right when you took it. Did that ruin the x-ray?",
              "name": "Mr. Jorge"
            },
            {
              "text": "The edges are blurry. I'll take another one real quick."
            },
            {
              "text": "Let's pause. A repeat means another exposure. Figure out what caused the blur first, or it could happen again."
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-05:conceito": {
        "kind": "presentation",
        "title": "Find the cause before repeating",
        "body": "Patient motion during exposure blurs edges. Clear instructions, comfortable support, and a short exposure time within protocol can help. If the patient is coughing, wait for the cough to pass. Digital images are easy to delete and repeat, so an unrecorded repeat can go unnoticed. Each repeat adds an exposure. The facility reviews rejected images to find causes and improve technique and training. In this simulation, describe the blur, identify its likely cause, and tell your supervisor. The team decides whether to repeat.",
        "keyPoints": [
          "Motion during exposure blurs edges.",
          "Prevent motion with clear instructions, support, and a short exposure time within protocol.",
          "A repeat adds an exposure. Find the cause and take it to the team."
        ]
      },
      "interaction:rtg-2026:m06:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the first lesson, what part of the setup helped produce sharper edges?",
        "help": "What happens to the edge when the source is closer to a point?",
        "feedback": {
          "correct": "A source closer to a point produces less geometric blur. Today you'll look at another kind of blur caused by motion.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the first lesson, what part of the setup helped produce sharper edges?",
        "options": {
          "option:rtg-2026:m06:aula-05:i1:a": {
            "label": "A smaller focal spot",
            "explanation": "A source closer to a point produces less geometric blur. Today you'll look at another kind of blur caused by motion."
          },
          "option:rtg-2026:m06:aula-05:i1:b": {
            "label": "A wider field",
            "explanation": "Opening the field increases the irradiated area and scatter. It doesn't sharpen edges."
          },
          "option:rtg-2026:m06:aula-05:i1:c": {
            "label": "The object farther from the detector",
            "explanation": "Moving the object away from the detector magnifies the projection. It doesn't make it sharper."
          },
          "option:rtg-2026:m06:aula-05:i1:d": {
            "label": "A tighter crop",
            "explanation": "Cropping changes the display. The edge has already formed."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the simulation, put the steps for handling an image with blurred edges in order.",
        "help": "What do you need to know before the team can decide about another exposure?",
        "feedback": {
          "correct": "You considered the cause before deciding. A repeat can reproduce the same defect if you don't address the cause.",
          "incorrect": "A decision about another exposure comes after you identify the cause. Pause, describe the blur, identify the cause, and tell the team."
        },
        "prompt": "In the simulation, put the steps for handling an image with blurred edges in order.",
        "items": {
          "item:rtg-2026:m06:aula-05:i2:2": "Describe where and how the image blurred",
          "item:rtg-2026:m06:aula-05:i2:1": "Pause before making another exposure",
          "item:rtg-2026:m06:aula-05:i2:3": "Identify the likely cause of the blur",
          "item:rtg-2026:m06:aula-05:i2:5": "Follow the team's decision on whether to repeat",
          "item:rtg-2026:m06:aula-05:i2:4": "Report what you saw and the likely cause to the supervisor"
        }
      },
      "interaction:rtg-2026:m06:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each simulation situation to a way to prevent motion discussed in this lesson.",
        "help": "What would help the patient hold still during exposure in each situation?",
        "feedback": {
          "correct": "Each cause has its own prevention step. Pause and address the cause before considering a repeat.",
          "incorrect": "Check which action fits each cause. What made it hard for the patient to stay still?"
        },
        "prompt": "Match each simulation situation to a way to prevent motion discussed in this lesson.",
        "pairs": {
          "pair:rtg-2026:m06:aula-05:i3:1": {
            "left": "The patient didn't know when to hold still",
            "right": "Give the instruction again in a short, clear sentence"
          },
          "pair:rtg-2026:m06:aula-05:i3:2": {
            "left": "The position is unstable and hard to hold",
            "right": "Check support and comfort within protocol"
          },
          "pair:rtg-2026:m06:aula-05:i3:3": {
            "left": "The protocol calls for a long exposure time",
            "right": "Ask your supervisor to review the technique"
          },
          "pair:rtg-2026:m06:aula-05:i3:4": {
            "left": "The patient starts coughing just before the exposure",
            "right": "Wait for the cough to pass and agree on when to start"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before anyone repeats the exposure?",
        "help": "Has the cause been resolved? Who decides whether to make another exposure?",
        "feedback": {
          "correct": "The blur may happen again while Mr. Jorge is still coughing. Keep the first image in the record and let the team decide whether to repeat.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before anyone repeats the exposure?",
        "context": "In the simulation, Mr. Jorge coughed and his chest image blurred. Duda has a hand on the exposure switch to repeat it. She says she can delete the first image later so no one needs to know. Mr. Jorge is still coughing.",
        "options": {
          "option:rtg-2026:m06:aula-05:i4:a": {
            "label": "Let her repeat it because she can delete the first image",
            "explanation": "Deleting the image doesn't undo the exposure. It also hides the repeat from the facility's review."
          },
          "option:rtg-2026:m06:aula-05:i4:b": {
            "label": "Ask her to pause and call Caio",
            "explanation": "The blur may happen again while Mr. Jorge is still coughing. Keep the first image in the record and let the team decide whether to repeat."
          },
          "option:rtg-2026:m06:aula-05:i4:c": {
            "label": "Repeat it myself while Mr. Jorge is still coughing",
            "explanation": "The cough may blur the image again, adding an exposure without improving the result."
          },
          "option:rtg-2026:m06:aula-05:i4:d": {
            "label": "Hold his chest so it doesn't move",
            "explanation": "Holding the patient with your hands puts you in the field and isn't part of the protocol. Pause and ask for help."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should the team use the report?",
        "help": "Why does a facility record and review the images it rejects?",
        "feedback": {
          "correct": "The goal is to reduce repeats by fixing technical problems and improving the team's skills.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should the team use the report?",
        "context": "Your class gets a fictional facility's monthly reject report. Positioning accounts for most rejected images and motion for fewer. A classmate suggests having everyone repeat more quickly.",
        "options": {
          "option:rtg-2026:m06:aula-05:i5:a": {
            "label": "Hide the rejects so the rate goes down",
            "explanation": "Hiding rejects takes away information the team needs to improve."
          },
          "option:rtg-2026:m06:aula-05:i5:b": {
            "label": "Punish whoever had the most rejected images",
            "explanation": "The review helps the team address causes and improve skills. Blame doesn't help with either."
          },
          "option:rtg-2026:m06:aula-05:i5:c": {
            "label": "Use the causes to guide training and adjustments",
            "explanation": "The goal is to reduce repeats by fixing technical problems and improving the team's skills."
          },
          "option:rtg-2026:m06:aula-05:i5:d": {
            "label": "Make the repeats faster so no one notices",
            "explanation": "A faster repeat is still a repeat. It just becomes less visible to the team."
          }
        }
      },
      "step:rtg-2026:m06:aula-05:fecho": {
        "kind": "presentation",
        "title": "Find the cause first",
        "body": "You can now recognize motion blur, match its cause to a prevention step, and take that information to the team before any repeat. Keeping a record of rejected images helps the team learn from them.",
        "dialogue": {
          "lines": [
            {
              "text": "Repeating before you know why it blurred is like flipping the same coin again."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-06": {
      "step:rtg-2026:m06:aula-06:abertura": {
        "kind": "presentation",
        "title": "Technical Image Adequacy",
        "body": "Use explicit technical criteria to assess an image and explain whether it can move forward or needs team review.",
        "dialogue": {
          "setting": "Simulation room workstation",
          "lines": [
            {
              "text": "There are three practice images on the screen. Which can move forward? Which ones would you bring to me, and why?"
            },
            {
              "text": "This one looks bad to me. Does that count as a reason?"
            },
            {
              "text": "Be specific. What did you check on the image?"
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-06:conceito": {
        "kind": "presentation",
        "title": "Check criteria one at a time",
        "body": "Technical review uses specific criteria. Clinical interpretation is a separate task. For this lesson, start with identification and the side marker. Check whether the collimated field covers all the requested anatomy. Next, check alignment and distortion. Then check sharpness, noise, and artifacts. Finally, compare the exposure index with the protocol's range. Processing can't restore information from a saturated area. If a criterion fails, name it and describe what you see to your supervisor. The team follows the facility's protocol to decide whether to accept it with limitations or repeat. Leave the record unchanged until the team reviews it.",
        "keyPoints": [
          "Name the criterion and describe what you see.",
          "Assess technical image quality. Leave diagnosis to the appropriate provider.",
          "Report any unmet criterion to your supervisor instead of changing the record on your own."
        ]
      },
      "interaction:rtg-2026:m06:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the last lesson, what came before any decision to repeat a blurry image?",
        "help": "Think about what Caio said about finding the cause of blur.",
        "feedback": {
          "correct": "Find the cause first and discuss the decision with the team. Today you'll apply this to all of the criteria.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the last lesson, what came before any decision to repeat a blurry image?",
        "options": {
          "option:rtg-2026:m06:aula-06:i1:a": {
            "label": "Delete the first image from the workstation",
            "explanation": "Deleting it hides the repeat from the facility's review."
          },
          "option:rtg-2026:m06:aula-06:i1:b": {
            "label": "Increase mAs to be safe",
            "explanation": "More mAs increases exposure. It doesn't address motion."
          },
          "option:rtg-2026:m06:aula-06:i1:c": {
            "label": "Make another exposure as quickly as possible",
            "explanation": "If you repeat before finding the cause, the same defect may come back."
          },
          "option:rtg-2026:m06:aula-06:i1:d": {
            "label": "Describe what you see and the likely cause",
            "explanation": "Find the cause first and discuss the decision with the team. Today you'll apply this to all of the criteria."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the practice image checks in the lesson's order, starting with identification.",
        "help": "What good is a sharp image if you can't tell whose it is or which side it shows?",
        "feedback": {
          "correct": "You verified the patient and side first. Then you checked the rest.",
          "incorrect": "Start by checking who the image belongs to and what it shows. Assess image quality next."
        },
        "prompt": "Put the practice image checks in the lesson's order, starting with identification.",
        "items": {
          "item:rtg-2026:m06:aula-06:i2:2": "All requested anatomy within the field",
          "item:rtg-2026:m06:aula-06:i2:3": "Alignment with no obvious distortion",
          "item:rtg-2026:m06:aula-06:i2:4": "Sharpness, noise, and artifacts",
          "item:rtg-2026:m06:aula-06:i2:1": "Patient identification and side marker",
          "item:rtg-2026:m06:aula-06:i2:5": "Exposure index within the protocol's range"
        }
      },
      "interaction:rtg-2026:m06:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each finding to the technical criterion it fails.",
        "help": "Think about geometry, exposure, field size, and motion. Which explains each finding?",
        "feedback": {
          "correct": "You identified the criterion for each finding. Name it when you describe the finding to the team.",
          "incorrect": "Recheck each match. Think about the specific issue you learned to recognize in each lesson."
        },
        "prompt": "Match each finding to the technical criterion it fails.",
        "pairs": {
          "pair:rtg-2026:m06:aula-06:i3:1": {
            "left": "Unclear edges throughout the image",
            "right": "No visible blur"
          },
          "pair:rtg-2026:m06:aula-06:i3:2": {
            "left": "Graininess throughout the image",
            "right": "Acceptable noise"
          },
          "pair:rtg-2026:m06:aula-06:i3:3": {
            "left": "Part of the requested anatomy outside the image",
            "right": "Full coverage of the requested anatomy"
          },
          "pair:rtg-2026:m06:aula-06:i3:4": {
            "left": "A visibly elongated structure",
            "right": "Alignment without distortion"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before sending the image?",
        "help": "Which check did the image fail? Who can decide how to handle it?",
        "feedback": {
          "correct": "The side marker is part of identification. If it wasn't recorded during acquisition, have your supervisor verify it and decide what to do.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before sending the image?",
        "context": "At the workstation, a simulated wrist image is sharp and well exposed, but there's no visible side marker. The practice order says right wrist. Duda suggests typing an \"R\" on the image before sending it to save time.",
        "options": {
          "option:rtg-2026:m06:aula-06:i4:a": {
            "label": "Pause and tell Prof. Lia the marker is missing",
            "explanation": "The side marker is part of identification. If it wasn't recorded during acquisition, have your supervisor verify it and decide what to do."
          },
          "option:rtg-2026:m06:aula-06:i4:b": {
            "label": "Type an \"R\" and send it because the order confirms the side",
            "explanation": "Adding a side on your own changes an unverified record. The order itself could contain an error."
          },
          "option:rtg-2026:m06:aula-06:i4:c": {
            "label": "Send it without a marker because the image looks good",
            "explanation": "A sharp image without verified laterality fails a basic identification check."
          },
          "option:rtg-2026:m06:aula-06:i4:d": {
            "label": "Repeat the exposure to include the marker",
            "explanation": "A repeat adds an exposure, and the team decides whether it's needed. Start by describing what's missing."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you explain your next step?",
        "help": "Go through the criteria one at a time. Which one did the image fail?",
        "feedback": {
          "correct": "You identified the criterion and described the finding. The team decides whether to accept the image with limitations or repeat it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you explain your next step?",
        "context": "A simulated chest image has identification and a marker, no blur, and an exposure index in range. At the bottom, the field ends just above the boundary the practice protocol requires. Duda thinks almost all of the area is enough.",
        "options": {
          "option:rtg-2026:m06:aula-06:i5:a": {
            "label": "Accept it because it meets most criteria",
            "explanation": "Passing other checks doesn't make up for this one. Identify the criterion the image failed."
          },
          "option:rtg-2026:m06:aula-06:i5:b": {
            "label": "Report it because part of the requested anatomy is missing",
            "explanation": "You identified the criterion and described the finding. The team decides whether to accept the image with limitations or repeat it."
          },
          "option:rtg-2026:m06:aula-06:i5:c": {
            "label": "Repeat because any failed check requires another exposure",
            "explanation": "Some failed checks can be handled without a repeat. The team makes that decision in this simulation."
          },
          "option:rtg-2026:m06:aula-06:i5:d": {
            "label": "Crop it so the bottom is no longer visible",
            "explanation": "Cropping would hide the issue. It can't restore anatomy outside the field."
          }
        }
      },
      "step:rtg-2026:m06:aula-06:fecho": {
        "kind": "presentation",
        "title": "Explain why the image can move forward or needs review",
        "body": "Use the criteria to review an image and describe any that it fails. Explain why the image can move forward or needs your supervisor's review. Your role here is technical review. The team decides about a repeat.",
        "dialogue": {
          "lines": [
            {
              "text": "Tell the team what you checked and what you saw. That's the hardest part of the conversation."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m06:aula-01:c1": {
      "prompt": "The source moves farther from the detector. The object stays the same distance from the detector. What happens to magnification?",
      "options": {
        "option:rtg-2026:m06:aula-01:c1:a": "It decreases because the beam diverges less at the object",
        "option:rtg-2026:m06:aula-01:c1:b": "It increases because the beam has farther to spread",
        "option:rtg-2026:m06:aula-01:c1:c": "It stays the same because only the object matters",
        "option:rtg-2026:m06:aula-01:c1:d": "It doubles as the source moves farther away"
      },
      "feedback": {
        "correct": "With the source farther away, rays passing the object's edges spread less before they reach the detector.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-01:c2": {
      "prompt": "In the projection model, what sharpens the edges while the distances stay the same?",
      "options": {
        "option:rtg-2026:m06:aula-01:c2:a": "Increase the exposure time",
        "option:rtg-2026:m06:aula-01:c2:b": "Select a smaller focal spot",
        "option:rtg-2026:m06:aula-01:c2:c": "Open the radiation field",
        "option:rtg-2026:m06:aula-01:c2:d": "Crop the image after acquisition"
      },
      "feedback": {
        "correct": "A source closer to a point produces less geometric blur at the edge.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-02:c1": {
      "prompt": "A structure appears shorter in the projection than it really is. Which setup explains that in the model?",
      "options": {
        "option:rtg-2026:m06:aula-02:c1:a": "Structure parallel to the detector, beam perpendicular",
        "option:rtg-2026:m06:aula-02:c1:b": "Structure tilted, beam perpendicular to the detector",
        "option:rtg-2026:m06:aula-02:c1:c": "Structure farther from the detector, no tilt",
        "option:rtg-2026:m06:aula-02:c1:d": "Structure touching the detector and parallel to it"
      },
      "feedback": {
        "correct": "The unangled beam projects a shorter length of the tilted structure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-02:c2": {
      "prompt": "How does size distortion differ from shape distortion?",
      "options": {
        "option:rtg-2026:m06:aula-02:c2:a": "Noise causes size distortion, and brightness causes shape distortion",
        "option:rtg-2026:m06:aula-02:c2:b": "Size distortion occurs only on film, and shape distortion only on digital images",
        "option:rtg-2026:m06:aula-02:c2:c": "Distance affects size distortion, and alignment affects shape distortion",
        "option:rtg-2026:m06:aula-02:c2:d": "Cropping fixes size distortion, and windowing fixes shape distortion"
      },
      "feedback": {
        "correct": "Distances change magnification. Tilting the object, tube, or detector changes projected shape.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-03:c1": {
      "prompt": "Why can excess exposure go unnoticed in digital radiography?",
      "options": {
        "option:rtg-2026:m06:aula-03:c1:a": "The detector shuts off when it reaches the limit",
        "option:rtg-2026:m06:aula-03:c1:b": "Excess exposure always darkens the image",
        "option:rtg-2026:m06:aula-03:c1:c": "Processing adjusts the displayed brightness",
        "option:rtg-2026:m06:aula-03:c1:d": "Noise rises as exposure increases"
      },
      "feedback": {
        "correct": "Rescaling can make images look good over a wide range of exposures.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-03:c2": {
      "prompt": "Which adjustment mainly changes beam penetration in the simulator?",
      "options": {
        "option:rtg-2026:m06:aula-03:c2:a": "Exposure time, in seconds",
        "option:rtg-2026:m06:aula-03:c2:b": "Tube current, in mA",
        "option:rtg-2026:m06:aula-03:c2:c": "Cropping the displayed image",
        "option:rtg-2026:m06:aula-03:c2:d": "Tube voltage, in kVp"
      },
      "feedback": {
        "correct": "Tube voltage affects photon energy and therefore penetration.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-04:c1": {
      "prompt": "An image is acquired with a field wider than needed. The edges are cropped afterward. What does cropping change?",
      "options": {
        "option:rtg-2026:m06:aula-04:c1:a": "The area the beam reached during acquisition",
        "option:rtg-2026:m06:aula-04:c1:b": "The exposure, which decreases too",
        "option:rtg-2026:m06:aula-04:c1:c": "What the displayed image shows",
        "option:rtg-2026:m06:aula-04:c1:d": "Nothing, because it's equivalent to collimation"
      },
      "feedback": {
        "correct": "Cropping changes what's visible on the display. The area exposed stays the same.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-04:c2": {
      "prompt": "Why can a smaller field that still covers the target improve image contrast?",
      "options": {
        "option:rtg-2026:m06:aula-04:c2:a": "It increases beam energy",
        "option:rtg-2026:m06:aula-04:c2:b": "It magnifies the target on the detector",
        "option:rtg-2026:m06:aula-04:c2:c": "It makes checking target coverage unnecessary",
        "option:rtg-2026:m06:aula-04:c2:d": "It produces less scatter"
      },
      "feedback": {
        "correct": "Irradiating less area produces less scatter radiation that can reach the detector.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-05:c1": {
      "prompt": "Why is it a problem to delete a blurry image and repeat the exposure without recording it?",
      "options": {
        "option:rtg-2026:m06:aula-05:c1:a": "The deleted image returns to PACS",
        "option:rtg-2026:m06:aula-05:c1:b": "The detector needs to cool down first",
        "option:rtg-2026:m06:aula-05:c1:c": "The second image always looks worse",
        "option:rtg-2026:m06:aula-05:c1:d": "The repeat is missing from the review"
      },
      "feedback": {
        "correct": "An unrecorded exposure stays hidden, and the team loses a chance to fix the cause or train on it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-05:c2": {
      "prompt": "Which measure directly reduces patient motion blur?",
      "options": {
        "option:rtg-2026:m06:aula-05:c2:a": "Use clear instructions and a short exposure",
        "option:rtg-2026:m06:aula-05:c2:b": "Open the field to leave more margin",
        "option:rtg-2026:m06:aula-05:c2:c": "Turn up the brightness at the workstation",
        "option:rtg-2026:m06:aula-05:c2:d": "Move the patient away from the detector"
      },
      "feedback": {
        "correct": "Clear instructions help the patient stay still. A shorter exposure gives motion less time to blur the image.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-06:c1": {
      "prompt": "An important area of a practice image is fully saturated. What does that mean for technical review?",
      "options": {
        "option:rtg-2026:m06:aula-06:c1:a": "You can fix it by darkening the window at the workstation",
        "option:rtg-2026:m06:aula-06:c1:b": "Noise is too high in that area",
        "option:rtg-2026:m06:aula-06:c1:c": "The information in that area cannot be recovered",
        "option:rtg-2026:m06:aula-06:c1:d": "The side marker was switched"
      },
      "feedback": {
        "correct": "Saturation loses information. Describe the finding and bring it to the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-06:c2": {
      "prompt": "Which reason for asking your supervisor to review the image names a specific criterion?",
      "options": {
        "option:rtg-2026:m06:aula-06:c2:a": "\"I don't like how it turned out\"",
        "option:rtg-2026:m06:aula-06:c2:b": "\"The image looks bad and unusual\"",
        "option:rtg-2026:m06:aula-06:c2:c": "\"I think we should repeat it just in case\"",
        "option:rtg-2026:m06:aula-06:c2:d": "\"Some of the requested anatomy is cut off\""
      },
      "feedback": {
        "correct": "That statement names the coverage requirement and describes what's missing. The team can use it to decide.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m06:aula-01": {
      "hook": "Complete the thought. The farther the object is from the detector, the … it appears.",
      "guided": {
        "prompt": "You move the block until it touches the detector. What happens to its projection?",
        "options": {
          "option:rtg-2026:m06:aula-01:rg:a": "It gets larger because it moved closer to the detector",
          "option:rtg-2026:m06:aula-01:rg:b": "It doubles because the block touches the detector",
          "option:rtg-2026:m06:aula-01:rg:c": "It gets closer to the object's actual size",
          "option:rtg-2026:m06:aula-01:rg:d": "It disappears because the block leaves the beam"
        },
        "feedback": {
          "correct": "Magnification is minimal when the object sits against the detector in this model.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "You move a small lamp farther from the wall without changing its power. What happens to the brightness at each point on the wall?",
        "options": {
          "option:rtg-2026:m06:aula-01:rt:a": "It gets brighter because the area increases",
          "option:rtg-2026:m06:aula-01:rt:b": "It stays the same because the power stayed the same",
          "option:rtg-2026:m06:aula-01:rt:c": "It goes dark because the light no longer reaches the wall",
          "option:rtg-2026:m06:aula-01:rt:d": "It gets dimmer because the same light covers more area"
        },
        "feedback": {
          "correct": "The x-ray beam behaves the same way. Greater distance spreads the beam over more area, so intensity at each point falls.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m06:aula-02": {
      "hook": "Complete the thought. In the reference setup, the object is … to the detector and the central ray is … to both.",
      "guided": {
        "prompt": "The object is parallel to the detector, and the central ray is perpendicular to both. How will the projected shape look?",
        "options": {
          "option:rtg-2026:m06:aula-02:rg:a": "The object will appear much longer",
          "option:rtg-2026:m06:aula-02:rg:b": "The object will appear much shorter",
          "option:rtg-2026:m06:aula-02:rg:c": "The object will appear reversed left to right",
          "option:rtg-2026:m06:aula-02:rg:d": "The object will appear close to its actual shape"
        },
        "feedback": {
          "correct": "A parallel object and perpendicular beam best preserve the object's shape in this model.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Late in the day the sun is low, and your shadow is much longer than you are tall. What explains that?",
        "options": {
          "option:rtg-2026:m06:aula-02:rt:a": "The light strikes the ground at a shallow angle",
          "option:rtg-2026:m06:aula-02:rt:b": "The sun gets closer to Earth in the afternoon",
          "option:rtg-2026:m06:aula-02:rt:c": "The ground magnifies anything touching it",
          "option:rtg-2026:m06:aula-02:rt:d": "The shadow grows because the light gets weaker"
        },
        "feedback": {
          "correct": "Light striking the ground at an angle elongates the shadow. The angled tube produces a similar effect in the model.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m06:aula-03": {
      "hook": "Complete the thought. kVp affects beam … and mAs affects the … of radiation.",
      "guided": {
        "prompt": "The simulated image looks grainy, and kVp is within the range on the technique chart. Which control is most directly related to that graininess?",
        "options": {
          "option:rtg-2026:m06:aula-03:rg:a": "mAs, which affects the amount of radiation",
          "option:rtg-2026:m06:aula-03:rg:b": "Focal spot size, which affects edge sharpness",
          "option:rtg-2026:m06:aula-03:rg:c": "Tube angle, which affects distortion",
          "option:rtg-2026:m06:aula-03:rg:d": "Windowing, which affects displayed brightness"
        },
        "feedback": {
          "correct": "Too little radiation reaching the detector shows up as image noise.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A phone photo taken at night without flash looks speckled. What does it have in common with a digital radiograph made with too little radiation?",
        "options": {
          "option:rtg-2026:m06:aula-03:rt:a": "Both show magnification from distance",
          "option:rtg-2026:m06:aula-03:rt:b": "Both have low signal and high noise",
          "option:rtg-2026:m06:aula-03:rt:c": "Both are distorted because of angle",
          "option:rtg-2026:m06:aula-03:rt:d": "Both show too much exposure"
        },
        "feedback": {
          "correct": "With little light or few x-ray photons reaching the detector, random fluctuations stand out.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m06:aula-04": {
      "hook": "Before answering, complete the thought. The target must be … and the extra margin should be …",
      "guided": {
        "prompt": "With the height fixed, the field is too narrow and cuts off the left edge. What's your first adjustment in this model?",
        "options": {
          "option:rtg-2026:m06:aula-04:rg:a": "Widen the field until the target fits",
          "option:rtg-2026:m06:aula-04:rg:b": "Narrow the field one more step",
          "option:rtg-2026:m06:aula-04:rg:c": "Move the crop boundary on screen",
          "option:rtg-2026:m06:aula-04:rg:d": "Keep it because the area is small"
        },
        "feedback": {
          "correct": "Start with the whole target. Then reduce any extra margin.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another model, the target is smaller and the field starts much wider than it. What happens if you open the field even more just in case?",
        "options": {
          "option:rtg-2026:m06:aula-04:rt:a": "The relative field area decreases",
          "option:rtg-2026:m06:aula-04:rt:b": "It increases area without helping coverage",
          "option:rtg-2026:m06:aula-04:rt:c": "The model measures each organ's dose",
          "option:rtg-2026:m06:aula-04:rt:d": "You no longer need to check the target"
        },
        "feedback": {
          "correct": "The wider field adds area that isn't needed for this target.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m06:aula-05": {
      "hook": "Complete the thought. Before I consider repeating, I need to know … the image blurred.",
      "guided": {
        "prompt": "In the simulation, the image is blurry. The patient says they didn't know when to hold their breath. Which likely cause should you report?",
        "options": {
          "option:rtg-2026:m06:aula-05:rg:a": "The tube's focal spot was too large",
          "option:rtg-2026:m06:aula-05:rg:b": "The instructions were unclear",
          "option:rtg-2026:m06:aula-05:rg:c": "The field was collimated too tightly",
          "option:rtg-2026:m06:aula-05:rg:d": "Too much exposure at the detector"
        },
        "feedback": {
          "correct": "The patient moved after misunderstanding the instruction. That's what to report to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "You photograph a child running in a dim room. The child appears as a blur. What would help you get a sharper image?",
        "options": {
          "option:rtg-2026:m06:aula-05:rt:a": "Move the phone closer to the child's face",
          "option:rtg-2026:m06:aula-05:rt:b": "Crop the photo afterward",
          "option:rtg-2026:m06:aula-05:rt:c": "Use a faster shutter speed",
          "option:rtg-2026:m06:aula-05:rt:d": "Turn up the screen brightness when viewing it"
        },
        "feedback": {
          "correct": "A shorter capture time gives motion less time to blur the image. The same idea applies to radiography.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m06:aula-06": {
      "hook": "Complete the thought. The criterion this image failed was … and what I see is …",
      "guided": {
        "prompt": "A practice image passes the other checks, but the bone edges are blurred. Which statement describes what you see using a criterion?",
        "options": {
          "option:rtg-2026:m06:aula-06:rg:a": "\"I'm not sure about this image\"",
          "option:rtg-2026:m06:aula-06:rg:b": "\"This exam has to be repeated right away\"",
          "option:rtg-2026:m06:aula-06:rg:c": "\"Blurred edges reduce sharpness\"",
          "option:rtg-2026:m06:aula-06:rg:d": "\"The simulated patient is restless\""
        },
        "feedback": {
          "correct": "You named the criterion and described the finding. Now the team has something to work with.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a document photography lab, one copy cuts off a corner of the page. The rest is legible. How could a reviewer describe the problem using a clear criterion?",
        "options": {
          "option:rtg-2026:m06:aula-06:rt:a": "\"The copy looks sloppy\"",
          "option:rtg-2026:m06:aula-06:rt:b": "\"The paper wasn't the best\"",
          "option:rtg-2026:m06:aula-06:rt:c": "\"Most of it looks fine, so it can move forward\"",
          "option:rtg-2026:m06:aula-06:rt:d": "\"The full page isn't in the image\""
        },
        "feedback": {
          "correct": "Use the same reasoning as for the radiograph. Name the requirement and describe what's missing.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
