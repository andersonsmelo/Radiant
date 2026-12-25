// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M22_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m22",
  "unitId": "unit:rtg-2026:m22",
  "contentVersion": "rtg-2026-m22-v1",
  "locale": "en-US",
  "materialSha256": "88fd32a5b3af5c92721af3998a57e117bac17953de0217c5064091bf2d8e5ff8",
  "presentation": {
    "title": "Image Processing, Display, and Informatics",
    "description": "What the system does before showing an image, how the monitor displays it, and how exams travel—including copies and downtime—within student limits: look, report, and follow procedure.",
    "unitTitle": "Image Processing, Display, and Informatics",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Image Processing, Display, and Informatics."
    }
  },
  "activities": {
    "activity:rtg-2026:m22:aula-01": {
      "step:rtg-2026:m22:aula-01:abertura": {
        "kind": "presentation",
        "title": "Histogram and Display Curve",
        "body": "Today you will learn to explain how the system finds the range of interest and what happens when it misreads the field.",
        "dialogue": {
          "setting": "Digital imaging lab",
          "lines": [
            {
              "text": "The simulator image came out dark, even though Caio says the exposure was spot on. How can it look dark if enough signal reached the detector?"
            },
            {
              "text": "Because before displaying anything, the system decides which values represent anatomy. If it picks the wrong range, the screen shows it wrong."
            },
            {
              "text": "Let's check the graph the system uses to make that choice. What do you think it counts?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-01:conceito": {
        "kind": "presentation",
        "title": "The system looks for the anatomy range",
        "body": "A histogram counts pixels by value: height is pixel count, and the horizontal axis is value. Here, value rises with exposure. On the left is the collimated area peak, with almost no signal. In the middle sits the wide anatomy group: the range of interest. On the right is the direct radiation peak outside the body. An S-shaped curve maps that range to brightness. A wrong field or body part can shift that range.",
        "keyPoints": [
          "Range of interest: the anatomy values, excluding the collimated area and direct radiation.",
          "Value direction depends on the system: where values drop with exposure, the ends flip.",
          "Odd-looking image: describe the field and appearance, then alert the team."
        ]
      },
      "interaction:rtg-2026:m22:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M05.04, a lookup table converts pixel values into screen brightness. What does that table take as its input?",
        "help": "Think about what the image actually stores in each pixel.",
        "feedback": {
          "correct": "Right: the lookup table takes each pixel value and outputs a brightness level for the screen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M05.04, a lookup table converts pixel values into screen brightness. What does that table take as its input?",
        "options": {
          "option:rtg-2026:m22:aula-01:i1:a": {
            "label": "The anatomical protocol name selected",
            "explanation": "The protocol guides processing, but the lookup table converts pixel values into brightness."
          },
          "option:rtg-2026:m22:aula-01:i1:b": {
            "label": "The image's pixel values",
            "explanation": "Right: the lookup table takes each pixel value and outputs a brightness level for the screen."
          },
          "option:rtg-2026:m22:aula-01:i1:c": {
            "label": "The radiation dose the patient received",
            "explanation": "The lookup table does not know patient dose; it works directly on the image's pixel values."
          },
          "option:rtg-2026:m22:aula-01:i1:d": {
            "label": "The field of view size in centimeters",
            "explanation": "Field of view affects pixel size, not the input values the lookup table converts."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the parts of the histogram and curve by tapping a tag and its marker. This diagram shows pixel value rising with exposure.",
        "help": "In this chart, value rises with exposure: little signal at one end, heavy signal at the other.",
        "feedback": {
          "correct": "Spot on: two outer peaks with no anatomy, the middle group, and the curve that maps it to brightness.",
          "incorrect": "At least one tag is misplaced: remember the low-signal end is the collimated area and the high-signal end is direct radiation."
        },
        "prompt": "Label the parts of the histogram and curve by tapping a tag and its marker. This diagram shows pixel value rising with exposure.",
        "points": {
          "point:rtg-2026:m22:aula-01:i2:1": "narrow bar at the far left end of the axis",
          "point:rtg-2026:m22:aula-01:i2:2": "wide group of bars in the middle of the axis",
          "point:rtg-2026:m22:aula-01:i2:3": "narrow bar at the far right end of the axis",
          "point:rtg-2026:m22:aula-01:i2:4": "right end of the blue bracket near the top",
          "point:rtg-2026:m22:aula-01:i2:5": "S-shaped line on the right graph, near the upper plateau"
        },
        "labels": {
          "label:rtg-2026:m22:aula-01:i2:2": "Anatomy",
          "label:rtg-2026:m22:aula-01:i2:4": "Values of interest",
          "label:rtg-2026:m22:aula-01:i2:1": "Collimated area",
          "label:rtg-2026:m22:aula-01:i2:6": "Patient dose",
          "label:rtg-2026:m22:aula-01:i2:5": "Conversion curve",
          "label:rtg-2026:m22:aula-01:i2:3": "Direct radiation"
        }
      },
      "interaction:rtg-2026:m22:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about how the system processes the histogram.",
        "help": "Ask for each statement: does it change the group of values the system treats as anatomy?",
        "feedback": {
          "correct": "You connected collimation and body-part selection directly to the range the system finds.",
          "incorrect": "Review the concept: the range depends on the field and selected body part, and keeps anatomy only."
        },
        "prompt": "Judge each statement about how the system processes the histogram.",
        "statements": {
          "statement:rtg-2026:m22:aula-01:i3:1": {
            "text": "Poor collimation can cause the system to pick the wrong range of interest.",
            "explanation": "True: a field that is too tight, too wide, or off-center is a common cause of histogram analysis errors."
          },
          "statement:rtg-2026:m22:aula-01:i3:2": {
            "text": "With the wrong range, an image can look dark or bright despite proper exposure.",
            "explanation": "True: detector exposure can be fine while brightness mapping turns out wrong."
          },
          "statement:rtg-2026:m22:aula-01:i3:3": {
            "text": "Direct radiation outside the body belongs inside the range of interest.",
            "explanation": "False: the range of interest covers anatomy only, excluding the collimated area and direct radiation."
          },
          "statement:rtg-2026:m22:aula-01:i3:4": {
            "text": "The body part selected on the unit does not affect the range the system finds.",
            "explanation": "False: choosing the wrong anatomical region is a well-known cause of range-of-interest errors."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select every situation that can make the system misread the range of interest.",
        "help": "A valid cause must alter the pixel values the system analyzes, not just how the screen shows them.",
        "feedback": {
          "correct": "You selected what changes the analyzed pixel values and left out what does not.",
          "incorrect": "Review the concept: errors come from what enters the histogram, like field, body part, and exposures, not display settings."
        },
        "prompt": "Select every situation that can make the system misread the range of interest.",
        "options": {
          "option:rtg-2026:m22:aula-01:i4:a": {
            "label": "Collimated field placed off-center from the body part",
            "explanation": "An off-center collimated field is a classic cause of range-of-interest errors."
          },
          "option:rtg-2026:m22:aula-01:i4:b": {
            "label": "A narrower display window set on the viewing workstation",
            "explanation": "Windowing happens later at display; it does not change the range the system selected."
          },
          "option:rtg-2026:m22:aula-01:i4:c": {
            "label": "Wrong anatomical region selected on the x-ray unit",
            "explanation": "The system relies on the selected body part to analyze the histogram: wrong region, wrong range."
          },
          "option:rtg-2026:m22:aula-01:i4:d": {
            "label": "Two exposures recorded on the same imaging plate",
            "explanation": "A double exposure mixes pixel values on one plate and can mislead histogram analysis."
          },
          "option:rtg-2026:m22:aula-01:i4:e": {
            "label": "An unusually long patient name entered at registration",
            "explanation": "Registration text never enters the image's pixel-value histogram."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A system from another manufacturer makes pixel values decrease as exposure increases. Which end of its histogram holds the direct radiation peak?",
        "help": "Flip the direction: what used to be the highest-signal end now gets the smallest numerical value.",
        "feedback": {
          "correct": "Right: if pixel value drops as exposure rises, maximum radiation lands at the lowest value.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A system from another manufacturer makes pixel values decrease as exposure increases. Which end of its histogram holds the direct radiation peak?",
        "options": {
          "option:rtg-2026:m22:aula-01:i5:a": {
            "label": "At the high-value end",
            "explanation": "In that inverted system, the high-value end corresponds to the collimated area with almost no signal."
          },
          "option:rtg-2026:m22:aula-01:i5:b": {
            "label": "In the middle, inside the anatomy group",
            "explanation": "Direct radiation always sits at an outer peak, outside the anatomy group, on any system."
          },
          "option:rtg-2026:m22:aula-01:i5:c": {
            "label": "Nowhere, because it does not appear on the graph",
            "explanation": "Direct radiation still hits the detector and shows up on the histogram as a narrow peak."
          },
          "option:rtg-2026:m22:aula-01:i5:d": {
            "label": "At the low-value end",
            "explanation": "Right: if pixel value drops as exposure rises, maximum radiation lands at the lowest value."
          }
        }
      },
      "step:rtg-2026:m22:aula-01:fecho": {
        "kind": "presentation",
        "title": "You can read what the system picked",
        "body": "Now you can explain how the system locates the range of interest on a histogram and why a wrong field or body part makes an image look too dark or too bright. When an image looks off, you describe it and call the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Describing the field and image appearance clearly gives whoever investigates a huge head start."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-02": {
      "step:rtg-2026:m22:aula-02:abertura": {
        "kind": "presentation",
        "title": "Edge Enhancement and Smoothing",
        "body": "Today you will learn to distinguish edge enhancement from smoothing and state the trade-off of each.",
        "dialogue": {
          "setting": "Digital imaging lab",
          "lines": [
            {
              "text": "I ran a filter on the simulator image and the bone looks super crisp, but the background turned all grainy. Did I break something?"
            },
            {
              "text": "You didn't break it; you made a trade. Every image filter comes with a cost."
            },
            {
              "text": "Look at the same edge step under three treatments. What changes in each profile?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-02:conceito": {
        "kind": "presentation",
        "title": "Every filter comes with a cost",
        "body": "This figure shows the same edge in three profiles. Horizontal axis: position across the edge; vertical axis: pixel value. Top is the original, with a short transition. Middle is edge enhancement, which exaggerates the jump at the border: contours look sharper, but image noise stands out more. Bottom is smoothing, which widens the transition: graininess drops, but fine adjacent details blend together. Facility protocols set how much of each filter to apply.",
        "keyPoints": [
          "Edge enhancement: sharper borders, more visible noise.",
          "Smoothing: smoother background, fine details blend together.",
          "Filter strength follows facility protocol."
        ]
      },
      "interaction:rtg-2026:m22:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M05.03 you saw that blur reduces sharpness. Along an edge, how does that loss of sharpness appear?",
        "help": "Picture your eye moving across the border from the light side to the dark side.",
        "feedback": {
          "correct": "Right: a sharp edge shifts from light to dark in a short span; a blurred edge spreads out.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M05.03 you saw that blur reduces sharpness. Along an edge, how does that loss of sharpness appear?",
        "options": {
          "option:rtg-2026:m22:aula-02:i1:a": {
            "label": "The edge looks brighter than the surrounding background",
            "explanation": "Higher brightness is not lower sharpness; what changes is the width of the transition."
          },
          "option:rtg-2026:m22:aula-02:i1:b": {
            "label": "The background around the edge looks noticeably grainier",
            "explanation": "Graininess is image noise, a different quality factor covered in M05.03."
          },
          "option:rtg-2026:m22:aula-02:i1:c": {
            "label": "The transition from light to dark spreads out wider",
            "explanation": "Right: a sharp edge shifts from light to dark in a short span; a blurred edge spreads out."
          },
          "option:rtg-2026:m22:aula-02:i1:d": {
            "label": "The edge disappears completely because contrast rises",
            "explanation": "Raising contrast does not erase an edge and does not measure sharpness."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each visual effect into the filter that causes it.",
        "help": "One filter accents borders; the other averages values across neighboring pixels.",
        "feedback": {
          "correct": "You cleanly separated what sharpens borders from what softens the image.",
          "incorrect": "Ask about each effect: does it sharpen the border, or widen the transition and soften the background?"
        },
        "prompt": "Sort each visual effect into the filter that causes it.",
        "categories": {
          "group:rtg-2026:m22:aula-02:i2:a": "Edge enhancement",
          "group:rtg-2026:m22:aula-02:i2:b": "Smoothing"
        },
        "items": {
          "item:rtg-2026:m22:aula-02:i2:5": "Exaggerates tone jumps right along a border",
          "item:rtg-2026:m22:aula-02:i2:1": "Makes bone outlines look sharper",
          "item:rtg-2026:m22:aula-02:i2:4": "Blends two thin adjacent lines together",
          "item:rtg-2026:m22:aula-02:i2:2": "Reduces grainy texture in the background",
          "item:rtg-2026:m22:aula-02:i2:6": "Widens the transition from light to dark",
          "item:rtg-2026:m22:aula-02:i2:3": "Makes background speckle stand out more"
        }
      },
      "interaction:rtg-2026:m22:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each filter or setting to what it produces.",
        "help": "One filter sharpens and the other softens, and each leaves a clear trade-off.",
        "feedback": {
          "correct": "You linked each filter to its trade-off, the original to a short transition, and filter strength to protocol.",
          "incorrect": "Review the concept: each filter trades a gain for a cost, and protocol sets the amount."
        },
        "prompt": "Match each filter or setting to what it produces.",
        "pairs": {
          "pair:rtg-2026:m22:aula-02:i3:1": {
            "left": "Heavy edge enhancement",
            "right": "Crisp outlines with a grainier background"
          },
          "pair:rtg-2026:m22:aula-02:i3:2": {
            "left": "Heavy smoothing",
            "right": "Smooth background with blended fine details"
          },
          "pair:rtg-2026:m22:aula-02:i3:3": {
            "left": "Original profile in the figure",
            "right": "Short transition with no border exaggeration"
          },
          "pair:rtg-2026:m22:aula-02:i3:4": {
            "left": "How much of each filter to apply",
            "right": "Follows the protocol set by the facility"
          }
        }
      },
      "interaction:rtg-2026:m22:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do now?",
        "help": "The filter hid the fine detail; facility protocol determines the right filter setting.",
        "feedback": {
          "correct": "Right: she reports what happened and leaves filter selection to facility protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do now?",
        "context": "In simulation, Duda applies heavy smoothing to a grainy image of a test object. The background looks clean and smooth, but a thin test wire that was clearly visible before nearly vanishes.",
        "options": {
          "option:rtg-2026:m22:aula-02:i4:a": {
            "label": "Describe the effect and ask Caio which protocol applies",
            "explanation": "Right: she reports what happened and leaves filter selection to facility protocol."
          },
          "option:rtg-2026:m22:aula-02:i4:b": {
            "label": "Crank up edge enhancement until the test wire shows up again",
            "explanation": "Edge enhancement might bring back the wire, but it boosts noise, and picking filters is not her call."
          },
          "option:rtg-2026:m22:aula-02:i4:c": {
            "label": "Send the smoothed image since the background looks clean now",
            "explanation": "Sending the image without reporting lets the loss of a fine detail slip through."
          },
          "option:rtg-2026:m22:aula-02:i4:d": {
            "label": "Repeat the exposure with higher technique to make up for it",
            "explanation": "The wire disappeared because of the filter, not exposure; repeating adds radiation for no reason."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: The same acquisition was processed two ways. Judge each statement.",
        "help": "Ask for each line: does it describe edge enhancement, smoothing, or facility policy?",
        "feedback": {
          "correct": "You separated what each filter gains, what it costs, and who sets the strength.",
          "incorrect": "Review the concept: edge enhancement accents edges and noise, smoothing softens and blends details, and protocol sets the amount."
        },
        "prompt": "The same acquisition was processed two ways. Judge each statement.",
        "statements": {
          "statement:rtg-2026:m22:aula-02:i5:1": {
            "text": "With edge enhancement, the wire looks sharper and the background grainier.",
            "explanation": "True: edge enhancement sharpens borders and also makes background noise stand out more."
          },
          "statement:rtg-2026:m22:aula-02:i5:2": {
            "text": "With smoothing, the background looks cleaner and thin lines can blend.",
            "explanation": "True: smoothing cuts graininess at the cost of fine-detail sharpness."
          },
          "statement:rtg-2026:m22:aula-02:i5:3": {
            "text": "With heavy smoothing, background grain stands out much more than before.",
            "explanation": "False: smoothing reduces graininess; edge enhancement is what makes noise stand out."
          },
          "statement:rtg-2026:m22:aula-02:i5:4": {
            "text": "How much of each filter to apply follows the facility's protocol.",
            "explanation": "True: filter strength comes from protocol, and you report any visual effect you notice."
          }
        }
      },
      "step:rtg-2026:m22:aula-02:fecho": {
        "kind": "presentation",
        "title": "You can spot a filter's trade-off",
        "body": "Now you can tell what edge enhancement and smoothing do to an image and what each one costs. You report the visual effect you see, while facility protocol decides how much filter to apply.",
        "dialogue": {
          "lines": [
            {
              "text": "No filter is free: always check what you gained and what you gave up."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-03": {
      "step:rtg-2026:m22:aula-03:abertura": {
        "kind": "presentation",
        "title": "The Display Monitor",
        "body": "Today you will learn to inspect a monitor test pattern and recognize ambient light and reflections as viewing problems.",
        "dialogue": {
          "setting": "Viewing room",
          "lines": [
            {
              "text": "The image file itself is fine, yet on this workstation it looks washed out and flat. Did the file change?"
            },
            {
              "text": "The file hasn't changed. What changed is what the monitor can show. That's why we inspect the monitor first."
            },
            {
              "text": "There's a test pattern built just for this. What do you think it needs to show?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-03:conceito": {
        "kind": "presentation",
        "title": "Inspect the pattern and report",
        "body": "Facilities check display monitors using a test pattern. Grayscale steps from black to white should stay distinct from each other, especially near the dark and bright ends. Squares containing a low-contrast inner patch show whether the monitor reveals subtle differences, and fine line pairs check sharpness. Ambient light adds to screen light and washes out dark tones, and reflections do the same. Your role is to look and report. Monitor calibration belongs to whoever the facility designates.",
        "keyPoints": [
          "Distinct steps, visible inner patch, and separate line pairs.",
          "Ambient light and glare hide dark tones.",
          "Your role is to look and report, not calibrate."
        ]
      },
      "interaction:rtg-2026:m22:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M05.04, windowing changes display without altering stored values. If a monitor fails to separate adjacent gray tones, what happens to the saved data?",
        "help": "Think about where the pixel values actually live: in the file or on the glass?",
        "feedback": {
          "correct": "Right: the monitor limits what you see, while the file keeps the original values.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M05.04, windowing changes display without altering stored values. If a monitor fails to separate adjacent gray tones, what happens to the saved data?",
        "options": {
          "option:rtg-2026:m22:aula-03:i1:a": {
            "label": "The stored pixel values change to match the screen tones",
            "explanation": "A monitor never rewrites the image file; it only displays what it receives."
          },
          "option:rtg-2026:m22:aula-03:i1:b": {
            "label": "It stays intact in the file; only the display gets worse",
            "explanation": "Right: the monitor limits what you see, while the file keeps the original values."
          },
          "option:rtg-2026:m22:aula-03:i1:c": {
            "label": "The image archive deletes tones the monitor cannot display",
            "explanation": "The archive saves pixel values without checking what a specific monitor can show."
          },
          "option:rtg-2026:m22:aula-03:i1:d": {
            "label": "Patient dose rises automatically to compensate for the screen",
            "explanation": "The monitor has nothing to do with dose, which happened during acquisition."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the part of the test pattern that checks whether each gray tone looks distinct from its neighbor, from black to white.",
        "help": "Look for the sequence of squares stepping from darkest to brightest.",
        "feedback": {
          "correct": "Spot on: every step should stand apart from its neighbor, especially near black and white.",
          "incorrect": "That region tests something else: look for the row of shades running from black to white."
        },
        "prompt": "Tap the part of the test pattern that checks whether each gray tone looks distinct from its neighbor, from black to white.",
        "regions": {
          "region:rtg-2026:m22:aula-03:i2:1": "Grayscale step bar",
          "region:rtg-2026:m22:aula-03:i2:2": "Dark square with inner patch",
          "region:rtg-2026:m22:aula-03:i2:3": "Light square with inner patch",
          "region:rtg-2026:m22:aula-03:i2:4": "Fine line pairs",
          "region:rtg-2026:m22:aula-03:i2:5": "Bright glare spot in the corner"
        }
      },
      "interaction:rtg-2026:m22:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select everything you should report when inspecting the test pattern.",
        "help": "Report anything that can hide image detail, not parts outside the displayed image.",
        "feedback": {
          "correct": "You flagged everything that affects screen viewing and skipped unrelated details.",
          "incorrect": "Review the concept: report merged steps, missing inner patches, blurred lines, and glare, not the bezel or clock."
        },
        "prompt": "Select everything you should report when inspecting the test pattern.",
        "options": {
          "option:rtg-2026:m22:aula-03:i3:a": {
            "label": "Two neighboring grayscale steps that look identical",
            "explanation": "Each step must look distinct from its neighbor; merged steps need to be reported."
          },
          "option:rtg-2026:m22:aula-03:i3:b": {
            "label": "The time shown by the workstation clock in the corner",
            "explanation": "The system clock has nothing to do with the monitor's image display quality."
          },
          "option:rtg-2026:m22:aula-03:i3:c": {
            "label": "A low-contrast inner patch that fails to appear",
            "explanation": "If the inner patch disappears, the monitor may hide subtle contrast differences."
          },
          "option:rtg-2026:m22:aula-03:i3:d": {
            "label": "Fine line pairs that look blurred together",
            "explanation": "Line pairs should stay distinct; blurred lines signal a loss of display sharpness."
          },
          "option:rtg-2026:m22:aula-03:i3:e": {
            "label": "The color of the plastic bezel around the screen",
            "explanation": "Bezel color does not change the diagnostic image shown on the display."
          },
          "option:rtg-2026:m22:aula-03:i3:f": {
            "label": "Window glare reflecting across the monitor",
            "explanation": "Reflections wash out dark tones and should always be reported."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Caio is inspecting the workstation monitor with you. Guide him on how to report it.",
        "help": "Think about who is authorized to adjust monitors and room lighting.",
        "feedback": {
          "correct": "You inspected, reported clearly, and left monitor and room adjustments to designated staff.",
          "incorrect": "Review that turn: your role is to inspect and report, without calibrating monitors or rearranging the room on your own."
        },
        "prompt": "Caio is inspecting the workstation monitor with you. Guide him on how to report it.",
        "turns": {
          "turn:rtg-2026:m22:aula-03:i4:1": {
            "line": "The low-contrast inner patch inside the dark square is barely visible on this monitor. What do you do?",
            "options": {
              "option:rtg-2026:m22:aula-03:i4:1a": {
                "label": "Turn up the brightness until the inner patch shows up.",
                "reply": "Okay, I'll push the brightness up and see if it pops out."
              },
              "option:rtg-2026:m22:aula-03:i4:1b": {
                "label": "Describe what I saw and call the person responsible for the monitor.",
                "reply": "Got it. I'll write down what you saw and contact the person in charge."
              },
              "option:rtg-2026:m22:aula-03:i4:1c": {
                "label": "Leave it alone because the image file is intact and that is all that counts.",
                "reply": "Alright, then we'll keep using this workstation as is."
              }
            }
          },
          "turn:rtg-2026:m22:aula-03:i4:2": {
            "line": "Sunlight from the window hits the screen directly and glares in the corner. Can we view images like this?",
            "options": {
              "option:rtg-2026:m22:aula-03:i4:2a": {
                "label": "Keep viewing anyway and tilt my head to look from the side.",
                "reply": "I'll just lean to the side and keep reviewing, then."
              },
              "option:rtg-2026:m22:aula-03:i4:2b": {
                "label": "Spin the monitor around to the other side of the desk immediately.",
                "reply": "Help me drag the desk over to the other corner, then."
              },
              "option:rtg-2026:m22:aula-03:i4:2c": {
                "label": "Report the glare and ask our supervisor to decide.",
                "reply": "I'll send a message to our supervisor now."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m22:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: In another room, overhead light reflects off the screen and affects dark tones most. Tap the part of the pattern you check first to spot that effect.",
        "help": "Think about which end of the grayscale ambient light washes out first.",
        "feedback": {
          "correct": "Spot on: the low-contrast inner patch inside the dark square is the first target to vanish under strong room light.",
          "incorrect": "That area does not test subtle dark-tone contrast: look for the low-contrast target on the darkest square."
        },
        "prompt": "In another room, overhead light reflects off the screen and affects dark tones most. Tap the part of the pattern you check first to spot that effect.",
        "regions": {
          "region:rtg-2026:m22:aula-03:i5:1": "Dark square with inner patch",
          "region:rtg-2026:m22:aula-03:i5:2": "Light square with inner patch",
          "region:rtg-2026:m22:aula-03:i5:3": "Fine line pairs",
          "region:rtg-2026:m22:aula-03:i5:4": "Bright glare spot in the corner"
        }
      },
      "step:rtg-2026:m22:aula-03:fecho": {
        "kind": "presentation",
        "title": "You inspect and report",
        "body": "Now you can inspect a display test pattern, recognize ambient light and glare as viewing problems, and report them clearly. Calibration and room changes belong to designated staff.",
        "dialogue": {
          "lines": [
            {
              "text": "Looking closely and reporting clearly is exactly what the team counts on you for."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-04": {
      "step:rtg-2026:m22:aula-04:abertura": {
        "kind": "presentation",
        "title": "How an Order Travels",
        "body": "Today you will learn to order the path from registration to archived image and tell where each data handoff begins.",
        "dialogue": {
          "setting": "Front desk and imaging room",
          "lines": [
            {
              "text": "Excuse me, my provider ordered an x-ray and said the results stay in the system. How does that order make it to the machine?",
              "name": "Ms. Marta"
            },
            {
              "text": "I'm not sure how to explain it clearly, Ms. Marta. Let me ask Caio."
            },
            {
              "text": "There are five stages connected by data handoffs. Knowing where each piece of data starts helps you spot errors fast."
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-04:conceito": {
        "kind": "presentation",
        "title": "Five stages, four handoffs",
        "body": "Registration and the imaging order record who the patient is and what exam was ordered. The Modality Worklist displays that order on the x-ray unit, without retyping. The unit adds acquisition data to the image and sends the DICOM file. The image archive, PACS, stores the study. The viewing workstation retrieves and displays it. Each arrow is a data handoff: the order arrives as registered, and the image carries those details in its DICOM header. That is why verification starts at the source.",
        "keyPoints": [
          "Registration, worklist, x-ray unit, archive, workstation.",
          "The DICOM header carries patient ID and acquisition data.",
          "The order arrives exactly as it was registered."
        ]
      },
      "interaction:rtg-2026:m22:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M05.05, the accession number appears in the DICOM header. What does it identify?",
        "help": "Recall the four hierarchy levels: patient, study, series, and image.",
        "feedback": {
          "correct": "Right: the accession number tracks the imaging order and identifies that study.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M05.05, the accession number appears in the DICOM header. What does it identify?",
        "options": {
          "option:rtg-2026:m22:aula-04:i1:a": {
            "label": "One specific series within an exam",
            "explanation": "Each series has its own identifiers, separate from the order's accession number."
          },
          "option:rtg-2026:m22:aula-04:i1:b": {
            "label": "The patient across every exam they ever had",
            "explanation": "The patient is identified by name and patient ID one level up."
          },
          "option:rtg-2026:m22:aula-04:i1:c": {
            "label": "The imaging order at the study level",
            "explanation": "Right: the accession number tracks the imaging order and identifies that study."
          },
          "option:rtg-2026:m22:aula-04:i1:d": {
            "label": "Each individual image's unique instance",
            "explanation": "Every single image has its own unique instance identifier at the lowest level."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the five stages along the imaging order path by tapping a tag and its block.",
        "help": "Start at the block where the order is entered, then follow the arrows.",
        "feedback": {
          "correct": "Spot on: the order starts at registration and ends as a viewable study after passing through the unit and archive.",
          "incorrect": "At least one tag is misplaced: follow the arrows from where the order starts to where the study is viewed."
        },
        "prompt": "Label the five stages along the imaging order path by tapping a tag and its block.",
        "points": {
          "point:rtg-2026:m22:aula-04:i2:1": "top left, the page with a pen",
          "point:rtg-2026:m22:aula-04:i2:2": "top center, the checklist with checkmarks",
          "point:rtg-2026:m22:aula-04:i2:3": "top right, the amber radiation symbol",
          "point:rtg-2026:m22:aula-04:i2:4": "bottom right, two overlapping picture frames",
          "point:rtg-2026:m22:aula-04:i2:5": "bottom center, the laptop with a checkmark on screen"
        },
        "labels": {
          "label:rtg-2026:m22:aula-04:i2:1": "Registration and order",
          "label:rtg-2026:m22:aula-04:i2:2": "Worklist",
          "label:rtg-2026:m22:aula-04:i2:3": "X-ray unit",
          "label:rtg-2026:m22:aula-04:i2:6": "Film printer",
          "label:rtg-2026:m22:aula-04:i2:5": "Viewing workstation",
          "label:rtg-2026:m22:aula-04:i2:4": "Image archive"
        }
      },
      "interaction:rtg-2026:m22:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put what each stage contributes to the exam in the order taught in this lesson.",
        "help": "Ask for each step: what already has to exist before this step can happen?",
        "feedback": {
          "correct": "Spot on: each stage adds its part and hands the study along to the next.",
          "incorrect": "Check again: the order starts at registration, and the workstation can only pull a study after it is archived."
        },
        "prompt": "Put what each stage contributes to the exam in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m22:aula-04:i3:4": "The image archive stores the complete study",
          "item:rtg-2026:m22:aula-04:i3:5": "The viewing workstation retrieves the study from the archive",
          "item:rtg-2026:m22:aula-04:i3:1": "Registration and order record the patient and requested exam",
          "item:rtg-2026:m22:aula-04:i3:3": "The x-ray unit adds acquisition data to the image",
          "item:rtg-2026:m22:aula-04:i3:2": "The worklist displays the order on the x-ray unit"
        }
      },
      "interaction:rtg-2026:m22:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about how data moves along the path.",
        "help": "Ask for each statement: at which stage does that piece of data originate?",
        "feedback": {
          "correct": "You traced exactly where each piece of data starts and where it goes.",
          "incorrect": "Review the concept: each detail starts at one stage and travels forward without later stages fixing it."
        },
        "prompt": "Judge each statement about how data moves along the path.",
        "statements": {
          "statement:rtg-2026:m22:aula-04:i4:1": {
            "text": "The x-ray unit receives the order details exactly as entered at registration.",
            "explanation": "True: the worklist sends the order to the unit without retyping, carrying whatever was registered."
          },
          "statement:rtg-2026:m22:aula-04:i4:2": {
            "text": "The viewing workstation automatically fixes a misspelled name from registration.",
            "explanation": "False: the workstation displays what it receives; authorized staff must fix registration errors."
          },
          "statement:rtg-2026:m22:aula-04:i4:3": {
            "text": "The worklist adds exposure acquisition data directly to the image.",
            "explanation": "False: the x-ray unit adds acquisition data; the worklist only displays the scheduled order."
          },
          "statement:rtg-2026:m22:aula-04:i4:4": {
            "text": "The image archive is the stage where the imaging order originates.",
            "explanation": "False: the order starts at registration; the archive only stores studies after acquisition."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda is in the imaging room and needs help with a simulated patient who is missing from the worklist.",
        "help": "Think about who can create or fix registration records, and what you must verify before exposing.",
        "feedback": {
          "correct": "You paused, reported the missing order, and still verified two patient identifiers before exposing.",
          "incorrect": "Review that turn: a missing worklist entry goes to the team, and verifying the patient against the screen still applies before exposure."
        },
        "prompt": "Duda is in the imaging room and needs help with a simulated patient who is missing from the worklist.",
        "turns": {
          "turn:rtg-2026:m22:aula-04:i5:1": {
            "line": "The patient is here, but I don't see her name on the unit's worklist. Can I type in a new entry so we don't fall behind?",
            "options": {
              "option:rtg-2026:m22:aula-04:i5:1a": {
                "label": "Type just her name and let the team fill in the rest later.",
                "reply": "Okay, I'll type just her name and leave the rest blank."
              },
              "option:rtg-2026:m22:aula-04:i5:1b": {
                "label": "Pick someone on the worklist with a similar-sounding name.",
                "reply": "There's a really similar name here, so I'll pick that one."
              },
              "option:rtg-2026:m22:aula-04:i5:1c": {
                "label": "Report the missing order and ask the team for support.",
                "reply": "Sounds good, I'll describe what I see and call the team."
              }
            }
          },
          "turn:rtg-2026:m22:aula-04:i5:2": {
            "line": "The team says the order is on the worklist now. What should I check before exposing?",
            "options": {
              "option:rtg-2026:m22:aula-04:i5:2a": {
                "label": "Verify two patient identifiers against the screen.",
                "reply": "I'll ask her for her full name and date of birth, then."
              },
              "option:rtg-2026:m22:aula-04:i5:2b": {
                "label": "Start right away since the team already fixed everything.",
                "reply": "If the team already sorted it out, I'll jump straight into the exam."
              },
              "option:rtg-2026:m22:aula-04:i5:2c": {
                "label": "Trust the name on screen without asking the patient anything.",
                "reply": "Since the name is on the screen, I won't bother asking her again."
              }
            }
          }
        }
      },
      "step:rtg-2026:m22:aula-04:fecho": {
        "kind": "presentation",
        "title": "You can trace the imaging order",
        "body": "Now you can order all five stages, say what each adds, and pinpoint where data begins. A missing or wrong registration goes to the team rather than being edited on your own.",
        "dialogue": {
          "lines": [
            {
              "text": "Checking at the source saves a whole lot of hunting at the end of the line."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-05": {
      "step:rtg-2026:m22:aula-05:abertura": {
        "kind": "presentation",
        "title": "Compression and Export",
        "body": "Today you will learn to distinguish lossless from lossy compression and check patient identifiers when exporting a copy.",
        "dialogue": {
          "setting": "Department informatics room",
          "lines": [
            {
              "text": "I need to share a simulator study with the class, and the file is huge. Can we make it smaller?"
            },
            {
              "text": "We can, but there are two ways to compress, and one throws data away. Plus, the copy still carries the patient's name if we're not careful."
            },
            {
              "text": "Look at the three copies of the same image and their file-size bars. What does each one trade?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-05:conceito": {
        "kind": "presentation",
        "title": "Smaller, without losing what matters",
        "body": "Compression shrinks file size, as the bars show. With lossless compression, the image returns identical to the original. With lossy compression, the file gets even smaller, but some data never comes back: in the figure, heavy lossy compression turns into blocky areas. The facility decides when and how much lossy compression is allowed. Before exporting, check patient identifiers in the header and also inside the image itself, where burned-in text may appear.",
        "keyPoints": [
          "Lossless: identical. Lossy: smaller file, permanent data loss.",
          "The facility sets when and how much lossy compression is allowed.",
          "Check both the DICOM header and the image itself."
        ]
      },
      "interaction:rtg-2026:m22:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M05.02, a matrix has N pixels per side. With no compression and the same bit depth, what happens to file size when the matrix grows from 1,000 to 2,000 pixels per side?",
        "help": "Count how many total pixels the image contains after both sides double.",
        "feedback": {
          "correct": "Right: doubling pixels in both directions gives four times as many pixels.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M05.02, a matrix has N pixels per side. With no compression and the same bit depth, what happens to file size when the matrix grows from 1,000 to 2,000 pixels per side?",
        "options": {
          "option:rtg-2026:m22:aula-05:i1:a": {
            "label": "The file takes up twice as much storage space",
            "explanation": "Each side doubles, and an image has two dimensions, so total pixels quadruple."
          },
          "option:rtg-2026:m22:aula-05:i1:b": {
            "label": "The file takes up the same storage space",
            "explanation": "More pixels mean more stored numbers, so an uncompressed file grows."
          },
          "option:rtg-2026:m22:aula-05:i1:c": {
            "label": "The file takes up half as much storage space",
            "explanation": "Adding pixels never shrinks an uncompressed image file."
          },
          "option:rtg-2026:m22:aula-05:i1:d": {
            "label": "The file takes up four times as much space",
            "explanation": "Right: doubling pixels in both directions gives four times as many pixels."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the bank.",
        "help": "Which type of compression restores the image bit for bit?",
        "feedback": {
          "correct": "Right: lossless brings back the exact original, while lossy gives up part of the data.",
          "incorrect": "Look closely at the names: one loses nothing and restores everything; the other discards data."
        },
        "prompt": "Complete the sentence using words from the bank.",
        "segments": [
          "With ",
          " compression, the image returns identical; with ",
          " compression, some data never comes back."
        ],
        "tokens": {
          "token:rtg-2026:m22:aula-05:i2:1": "lossless",
          "token:rtg-2026:m22:aula-05:i2:3": "manual",
          "token:rtg-2026:m22:aula-05:i2:2": "lossy",
          "token:rtg-2026:m22:aula-05:i2:5": "automatic",
          "token:rtg-2026:m22:aula-05:i2:4": "double"
        }
      },
      "interaction:rtg-2026:m22:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Answer true or false for each statement about compression and exported copies.",
        "help": "Read each statement carefully before tapping true or false.",
        "feedback": {
          "correct": "You separated how compression works from facility rules and patient-identifier checks.",
          "incorrect": "Review the concept: lossless vs. lossy, who sets the ratio, and where to check for patient ID."
        },
        "prompt": "Answer true or false for each statement about compression and exported copies.",
        "statements": {
          "statement:rtg-2026:m22:aula-05:i3:1": {
            "text": "Lossless compression restores an image identical to the original.",
            "explanation": "Lossless preserves every bit, so the restored image matches the original exactly."
          },
          "statement:rtg-2026:m22:aula-05:i3:2": {
            "text": "Lossy compression trades some fidelity for a smaller file size.",
            "explanation": "Lossy discards part of the data to make storage and transfer smaller."
          },
          "statement:rtg-2026:m22:aula-05:i3:3": {
            "text": "Whoever exports a copy chooses the compression ratio on their own.",
            "explanation": "The facility sets the compression ratio and when lossy compression is allowed."
          },
          "statement:rtg-2026:m22:aula-05:i3:4": {
            "text": "Lossless compression also makes the file smaller than the original.",
            "explanation": "Lossless still reduces file size, just less than lossy, while keeping every value intact."
          },
          "statement:rtg-2026:m22:aula-05:i3:5": {
            "text": "When exporting, check for burned-in text inside the image itself.",
            "explanation": "The header is not the only place: identifiers can be burned right into the image."
          },
          "statement:rtg-2026:m22:aula-05:i3:6": {
            "text": "Once the header is cleared, the exported image needs no visual check.",
            "explanation": "A visual check is still needed because patient text can remain burned into the pixels."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do now?",
        "help": "The name is burned inside the image pixels: who decides how to handle that?",
        "feedback": {
          "correct": "Right: burned-in identifiers require a facility decision, and reporting is her role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do now?",
        "context": "Duda is exporting a simulation study for class. The facility instructed her to use the de-identified export workflow. When she opens the copy, she spots the simulated patient's name burned into one corner of the image.",
        "options": {
          "option:rtg-2026:m22:aula-05:i4:a": {
            "label": "Pause, describe what she saw, and ask for support before sending",
            "explanation": "Right: burned-in identifiers require a facility decision, and reporting is her role."
          },
          "option:rtg-2026:m22:aula-05:i4:b": {
            "label": "Send the copy because the workflow already cleared the header",
            "explanation": "Clearing the DICOM header still leaves the patient's name visible in the image corner."
          },
          "option:rtg-2026:m22:aula-05:i4:c": {
            "label": "Crop the corner on screen and share a screenshot of the image",
            "explanation": "Cropping on your own steps outside the workflow and can mask an underlying export issue."
          },
          "option:rtg-2026:m22:aula-05:i4:d": {
            "label": "Paint over the name in a drawing app and send the edited copy",
            "explanation": "Editing medical images on your own is not part of the export role."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each action or rule: is it something you do, or something the facility defines?",
        "help": "The person exporting checks and reports; the facility sets policies and methods.",
        "feedback": {
          "correct": "You cleanly separated what the exporter checks from what the facility defines.",
          "incorrect": "Ask about each item: is it a check and alert, or a facility-level rule?"
        },
        "prompt": "Sort each action or rule: is it something you do, or something the facility defines?",
        "categories": {
          "group:rtg-2026:m22:aula-05:i5:a": "You do",
          "group:rtg-2026:m22:aula-05:i5:b": "Facility defines"
        },
        "items": {
          "item:rtg-2026:m22:aula-05:i5:6": "Follow the assigned export workflow",
          "item:rtg-2026:m22:aula-05:i5:3": "Which studies allow lossy compression",
          "item:rtg-2026:m22:aula-05:i5:4": "Alert the team if patient ID still appears",
          "item:rtg-2026:m22:aula-05:i5:2": "Check the copy for a name burned into the image",
          "item:rtg-2026:m22:aula-05:i5:5": "Method for removing patient identifiers",
          "item:rtg-2026:m22:aula-05:i5:1": "Lossy compression ratio"
        }
      },
      "step:rtg-2026:m22:aula-05:fecho": {
        "kind": "presentation",
        "title": "You export with care",
        "body": "Now you can distinguish lossless from lossy compression and check exported copies for identifiers. Ratios, allowed loss, and de-identification methods belong to the facility; you check and report.",
        "dialogue": {
          "lines": [
            {
              "text": "Copying a study looks simple, yet patient names love to tag along."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-06": {
      "step:rtg-2026:m22:aula-06:abertura": {
        "kind": "presentation",
        "title": "When the System Goes Down",
        "body": "Today you will learn to follow the facility's downtime procedure without improvising patient identification.",
        "dialogue": {
          "setting": "Imaging room, late morning",
          "lines": [
            {
              "text": "The worklist just went down and the simulated patient is already waiting. If I type her info into the unit, we'll be done in a minute."
            },
            {
              "text": "One minute now, and next week someone spends hours hunting for that study. The facility has a written procedure for this."
            },
            {
              "text": "Before doing anything, ask: which stage along the path stopped working?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-06:conceito": {
        "kind": "presentation",
        "title": "System down? Follow facility procedure",
        "body": "Sometimes a system goes down: the worklist fails to load, the archive stops responding, or the viewing workstation will not open. The facility sets a written downtime procedure, which can vary depending on which system is down. Your role is to alert your supervisor, describe what you see, and follow the assigned procedure. Never improvise patient identification: do not create temporary registrations, borrow another patient's record, or merge studies. Reconciling records later belongs to designated staff.",
        "keyPoints": [
          "Downtime procedure: written and set by the facility.",
          "Alert, describe, and follow the procedure.",
          "No temporary entries, no borrowed records, no merging studies."
        ]
      },
      "interaction:rtg-2026:m22:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M22.04, the worklist displays the order on the x-ray unit. What does the unit lose if the worklist fails to arrive?",
        "help": "Think about what the worklist delivers to the x-ray unit.",
        "feedback": {
          "correct": "Right: without the worklist, scheduled order details do not load onto the unit.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M22.04, the worklist displays the order on the x-ray unit. What does the unit lose if the worklist fails to arrive?",
        "options": {
          "option:rtg-2026:m22:aula-06:i1:a": {
            "label": "The ability to generate x-rays for the exam",
            "explanation": "X-ray generation does not depend on the network worklist."
          },
          "option:rtg-2026:m22:aula-06:i1:b": {
            "label": "The standard DICOM header on any new image",
            "explanation": "The unit still builds a header with each image; what is missing is the order."
          },
          "option:rtg-2026:m22:aula-06:i1:c": {
            "label": "The ready-made order with exam details",
            "explanation": "Right: without the worklist, scheduled order details do not load onto the unit."
          },
          "option:rtg-2026:m22:aula-06:i1:d": {
            "label": "The display window on the viewing workstation",
            "explanation": "Display windowing belongs to the workstation, not the x-ray unit."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: The image archive stopped responding. Tap the block on the path that now has nowhere to pull studies from.",
        "help": "Follow the arrow leaving the image archive.",
        "feedback": {
          "correct": "Spot on: the viewing workstation pulls studies from the archive, so when the archive is down, it cannot retrieve them.",
          "incorrect": "That block does not pull studies from the archive: look for the stage that displays stored images."
        },
        "prompt": "The image archive stopped responding. Tap the block on the path that now has nowhere to pull studies from.",
        "regions": {
          "region:rtg-2026:m22:aula-06:i2:1": "Registration and order",
          "region:rtg-2026:m22:aula-06:i2:2": "Worklist",
          "region:rtg-2026:m22:aula-06:i2:3": "X-ray unit",
          "region:rtg-2026:m22:aula-06:i2:4": "Viewing workstation"
        }
      },
      "interaction:rtg-2026:m22:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Lia is with you during system downtime while a simulated patient is waiting.",
        "help": "Think about what the facility wrote for downtime and what you can honestly tell a waiting patient.",
        "feedback": {
          "correct": "You alerted supervision, followed the downtime procedure, and updated the patient without promising unknowns.",
          "incorrect": "Review that turn: during downtime, alert supervision, follow facility procedure, and never improvise IDs or promise wait times."
        },
        "prompt": "Lia is with you during system downtime while a simulated patient is waiting.",
        "turns": {
          "turn:rtg-2026:m22:aula-06:i3:1": {
            "line": "The worklist has been down for ten minutes and the patient is waiting. Duda wants to type her info directly into the unit. What do you say?",
            "options": {
              "option:rtg-2026:m22:aula-06:i3:1a": {
                "label": "Type it in fast and let someone fix registration later.",
                "reply": "Typing fast moves the exam along, but who fixes the record afterward?"
              },
              "option:rtg-2026:m22:aula-06:i3:1b": {
                "label": "Alert our supervisor and follow the procedure.",
                "reply": "Sounds like a plan. I'll alert supervision and pull up the procedure."
              },
              "option:rtg-2026:m22:aula-06:i3:1c": {
                "label": "Reuse the previous patient's entry and just swap the name.",
                "reply": "Reusing the prior record saves time, but whose identifiers would stay attached?"
              }
            }
          },
          "turn:rtg-2026:m22:aula-06:i3:2": {
            "line": "The patient asks how long the delay will take. How do you answer?",
            "options": {
              "option:rtg-2026:m22:aula-06:i3:2a": {
                "label": "Tell her the exam is canceled because of the outage.",
                "reply": "That'll worry her, but it's what I know right now."
              },
              "option:rtg-2026:m22:aula-06:i3:2b": {
                "label": "Promise her it will be five minutes flat, so just sit tight.",
                "reply": "Five minutes is awfully tight; I hope we can actually keep that."
              },
              "option:rtg-2026:m22:aula-06:i3:2c": {
                "label": "The system is down, and I'll update her when I know more.",
                "reply": "I'll let her know just like that and come back with an update."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m22:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select everything you should do when a system along the order path goes down.",
        "help": "Select actions that protect patient identity and hand decisions to the facility.",
        "feedback": {
          "correct": "You chose alerting, describing, and following procedure, while rejecting improvisation.",
          "incorrect": "Review the concept: alert, describe, and follow procedure; temporary entries and borrowed records stay out."
        },
        "prompt": "Select everything you should do when a system along the order path goes down.",
        "options": {
          "option:rtg-2026:m22:aula-06:i4:a": {
            "label": "Alert your supervisor about which system stopped",
            "explanation": "Alerting supervision comes first so the team can direct next steps."
          },
          "option:rtg-2026:m22:aula-06:i4:b": {
            "label": "Type a temporary registration directly into the unit",
            "explanation": "Creating a temporary registration improvises patient ID and steps outside your role."
          },
          "option:rtg-2026:m22:aula-06:i4:c": {
            "label": "Follow the facility's written downtime procedure",
            "explanation": "The written procedure defines the approved path for each system outage."
          },
          "option:rtg-2026:m22:aula-06:i4:d": {
            "label": "Describe what the screen shows without guessing",
            "explanation": "Clear, factual descriptions help technical staff troubleshoot the outage."
          },
          "option:rtg-2026:m22:aula-06:i4:e": {
            "label": "Borrow records from a patient with a similar name",
            "explanation": "Borrowing another patient's record attaches the image to the wrong identity."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: During downtime, sort each item: is it something you do, or something the facility decides?",
        "help": "You act within the procedure; the facility writes and directs it.",
        "feedback": {
          "correct": "You separated what room staff handle from what the facility defines.",
          "incorrect": "Ask about each item: is it alerting, describing, and following, or a facility-level decision?"
        },
        "prompt": "During downtime, sort each item: is it something you do, or something the facility decides?",
        "categories": {
          "group:rtg-2026:m22:aula-06:i5:a": "You do",
          "group:rtg-2026:m22:aula-06:i5:b": "Facility decides"
        },
        "items": {
          "item:rtg-2026:m22:aula-06:i5:2": "Which downtime procedure applies",
          "item:rtg-2026:m22:aula-06:i5:6": "Who reconciles records afterward",
          "item:rtg-2026:m22:aula-06:i5:3": "Describe what the screen displays",
          "item:rtg-2026:m22:aula-06:i5:4": "When to return to normal workflow",
          "item:rtg-2026:m22:aula-06:i5:5": "Follow the assigned procedure",
          "item:rtg-2026:m22:aula-06:i5:1": "Alert supervision about the outage"
        }
      },
      "step:rtg-2026:m22:aula-06:fecho": {
        "kind": "presentation",
        "title": "You follow procedure without improvising",
        "body": "Now you know how to respond to system downtime: alert supervision, describe what you see, follow the written procedure, and never improvise patient ID. Returning to normal and reconciling records belong to designated staff.",
        "dialogue": {
          "lines": [
            {
              "text": "On the day a system goes down, the written procedure is your best teammate."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m22:aula-01:c1": {
      "prompt": "What does the system look for in an image's histogram?",
      "options": {
        "option:rtg-2026:m22:aula-01:c1:a": "The range of values that represents anatomy",
        "option:rtg-2026:m22:aula-01:c1:b": "The single brightest pixel to set screen brightness",
        "option:rtg-2026:m22:aula-01:c1:c": "The radiation dose the patient received during the exam",
        "option:rtg-2026:m22:aula-01:c1:d": "The darkest pixel value anywhere in the image"
      },
      "feedback": {
        "correct": "Right: it locates the anatomy group so the brightness curve maps that range.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-01:c2": {
      "prompt": "Detector exposure was appropriate, yet the image came out far too dark. Which explanation fits this lesson?",
      "options": {
        "option:rtg-2026:m22:aula-01:c2:a": "Exposure was proper, so the image cannot look dark",
        "option:rtg-2026:m22:aula-01:c2:b": "The workstation window altered the stored pixel values",
        "option:rtg-2026:m22:aula-01:c2:c": "The range of interest was misread due to field or region",
        "option:rtg-2026:m22:aula-01:c2:d": "Histograms only apply to film-screen x-ray systems"
      },
      "feedback": {
        "correct": "Right: a misread range shifts brightness mapping even when detector exposure was appropriate.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-02:c1": {
      "prompt": "Two thin adjacent lines, clearly separate in the original, merge into one after filtering, and the background looks smooth. Which filter explains this best?",
      "options": {
        "option:rtg-2026:m22:aula-02:c1:a": "Heavy edge enhancement",
        "option:rtg-2026:m22:aula-02:c1:b": "Heavy smoothing",
        "option:rtg-2026:m22:aula-02:c1:c": "Higher detector exposure",
        "option:rtg-2026:m22:aula-02:c1:d": "Changing the workstation display window"
      },
      "feedback": {
        "correct": "Right: smoothing softens the background and blends close fine details together.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-02:c2": {
      "prompt": "What is the most likely cost of pushing edge enhancement too high?",
      "options": {
        "option:rtg-2026:m22:aula-02:c2:a": "Fine details vanish because the edge transition widens",
        "option:rtg-2026:m22:aula-02:c2:b": "Detector exposure increases along with the filter level",
        "option:rtg-2026:m22:aula-02:c2:c": "The image file stops storing the original pixel values",
        "option:rtg-2026:m22:aula-02:c2:d": "Image noise stands out more alongside the sharper edges"
      },
      "feedback": {
        "correct": "Right: edge enhancement accents borders and makes noise more noticeable at the same time.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-03:c1": {
      "prompt": "Two neighboring grayscale steps on the test pattern look identical. What should you do?",
      "options": {
        "option:rtg-2026:m22:aula-03:c1:a": "Adjust the monitor brightness until they separate",
        "option:rtg-2026:m22:aula-03:c1:b": "Treat it as fine because the saved image file is intact",
        "option:rtg-2026:m22:aula-03:c1:c": "Describe what I saw and notify my supervisor",
        "option:rtg-2026:m22:aula-03:c1:d": "Delete the test pattern file from the workstation"
      },
      "feedback": {
        "correct": "Right: you report the finding so designated staff can decide on calibration.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-03:c2": {
      "prompt": "Why does ambient room light make dark tones harder to see?",
      "options": {
        "option:rtg-2026:m22:aula-03:c2:a": "It adds to screen light and washes dark tones together",
        "option:rtg-2026:m22:aula-03:c2:b": "It changes the pixel values stored inside the image file",
        "option:rtg-2026:m22:aula-03:c2:c": "It lowers the detector exposure of the original exam",
        "option:rtg-2026:m22:aula-03:c2:d": "It only affects the brightest white tones on the screen"
      },
      "feedback": {
        "correct": "Right: room light raises the brightness of black areas, making dark shades look alike.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-04:c1": {
      "prompt": "At which stage do the acquisition details carried in the image's DICOM header originate?",
      "options": {
        "option:rtg-2026:m22:aula-04:c1:a": "At the worklist",
        "option:rtg-2026:m22:aula-04:c1:b": "At registration and order entry",
        "option:rtg-2026:m22:aula-04:c1:c": "At the viewing workstation",
        "option:rtg-2026:m22:aula-04:c1:d": "At the x-ray unit"
      },
      "feedback": {
        "correct": "Right: the x-ray unit attaches acquisition data to the image before sending it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-04:c2": {
      "prompt": "A patient's name was entered wrong at registration and nobody caught it. Under what name will the image likely reach the archive?",
      "options": {
        "option:rtg-2026:m22:aula-04:c2:a": "Under a name auto-corrected by the workstation",
        "option:rtg-2026:m22:aula-04:c2:b": "Under the same misspelled name from registration",
        "option:rtg-2026:m22:aula-04:c2:c": "Under a default name picked by the x-ray unit",
        "option:rtg-2026:m22:aula-04:c2:d": "With no name, because the archive rejects typos"
      },
      "feedback": {
        "correct": "Right: the order travels as registered and the image carries it forward, so checks start at the source.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-05:c1": {
      "prompt": "Compared pixel by pixel with the original, a compressed copy shows altered values. Which type of compression was used?",
      "options": {
        "option:rtg-2026:m22:aula-05:c1:a": "Lossy compression",
        "option:rtg-2026:m22:aula-05:c1:b": "Lossless compression",
        "option:rtg-2026:m22:aula-05:c1:c": "Heavy edge enhancement",
        "option:rtg-2026:m22:aula-05:c1:d": "A narrow display window"
      },
      "feedback": {
        "correct": "Right: lossy compression discards part of the data, so pixel values do not return identically.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-05:c2": {
      "prompt": "Before sending an exported copy of a study, what should you inspect in addition to the DICOM header?",
      "options": {
        "option:rtg-2026:m22:aula-05:c2:a": "Whether the display window is set narrow",
        "option:rtg-2026:m22:aula-05:c2:b": "Whether the monitor shows every grayscale step",
        "option:rtg-2026:m22:aula-05:c2:c": "Whether identifiers are burned into the image",
        "option:rtg-2026:m22:aula-05:c2:d": "Whether the compression ratio is as high as possible"
      },
      "feedback": {
        "correct": "Right: copies can carry burned-in text inside the image itself, which must also be checked.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-06:c1": {
      "prompt": "The image archive just went down and a simulated patient is waiting. What do you do first?",
      "options": {
        "option:rtg-2026:m22:aula-06:c1:a": "Save the exam images on my personal phone until it returns",
        "option:rtg-2026:m22:aula-06:c1:b": "Type a temporary registration so the exam can go ahead",
        "option:rtg-2026:m22:aula-06:c1:c": "Wait quietly until the archive comes back on its own",
        "option:rtg-2026:m22:aula-06:c1:d": "Alert my supervisor and follow the facility procedure"
      },
      "feedback": {
        "correct": "Right: alerting supervision and following the written procedure is always step one.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-06:c2": {
      "prompt": "Who defines the downtime procedure that applies during a system outage?",
      "options": {
        "option:rtg-2026:m22:aula-06:c2:a": "Each student, based on the situation",
        "option:rtg-2026:m22:aula-06:c2:b": "The facility, in a written policy",
        "option:rtg-2026:m22:aula-06:c2:c": "The workstation monitor manufacturer",
        "option:rtg-2026:m22:aula-06:c2:d": "The DICOM standard, identical at every site"
      },
      "feedback": {
        "correct": "Right: the facility sets the downtime procedure in writing, and you follow it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m22:aula-01": {
      "hook": "Finish the sentence: a histogram counts how many pixels have each ...",
      "guided": {
        "prompt": "What does a histogram count in a digital image?",
        "options": {
          "option:rtg-2026:m22:aula-01:rg:a": "How many exposures were taken during the shift",
          "option:rtg-2026:m22:aula-01:rg:b": "How many centimeters the field of view covers",
          "option:rtg-2026:m22:aula-01:rg:c": "How many pixels share each value",
          "option:rtg-2026:m22:aula-01:rg:d": "How many patients are waiting on the worklist"
        },
        "feedback": {
          "correct": "Right: the chart plots the frequency of each pixel value across the image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In simulation, the phantom image turns out dark and the collimated field was shifted well off-center. What do you do?",
        "options": {
          "option:rtg-2026:m22:aula-01:rt:a": "Repeat the exposure with higher technique on my own",
          "option:rtg-2026:m22:aula-01:rt:b": "Describe the field and appearance, then call the team",
          "option:rtg-2026:m22:aula-01:rt:c": "Turn up the monitor brightness until the image looks fine",
          "option:rtg-2026:m22:aula-01:rt:d": "Send it as is and wait to see if anyone complains"
        },
        "feedback": {
          "correct": "Right: describing what happened and asking for support is your role; the team decides next steps.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m22:aula-02": {
      "hook": "Finish the sentence: edge enhancement sharpens borders, but also makes ... stand out more.",
      "guided": {
        "prompt": "Besides sharper contours, what else does edge enhancement make more visible?",
        "options": {
          "option:rtg-2026:m22:aula-02:rg:a": "Image noise",
          "option:rtg-2026:m22:aula-02:rg:b": "Pixel size",
          "option:rtg-2026:m22:aula-02:rg:c": "Patient dose",
          "option:rtg-2026:m22:aula-02:rg:d": "Protocol name"
        },
        "feedback": {
          "correct": "Right: edge enhancement amplifies image noise along with the borders.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a test image, a thin wire looks sharp, but the background is far grainier than in the original. Which filter was overused?",
        "options": {
          "option:rtg-2026:m22:aula-02:rt:a": "Smoothing",
          "option:rtg-2026:m22:aula-02:rt:b": "Brightness conversion on screen",
          "option:rtg-2026:m22:aula-02:rt:c": "File compression",
          "option:rtg-2026:m22:aula-02:rt:d": "Edge enhancement"
        },
        "feedback": {
          "correct": "Right: edge enhancement sharpens the wire and amplifies background graininess.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m22:aula-03": {
      "hook": "Finish the sentence: the low-contrast inner patch inside each square should be ...",
      "guided": {
        "prompt": "What does the low-contrast inner patch inside a test-pattern square check?",
        "options": {
          "option:rtg-2026:m22:aula-03:rg:a": "Whether the image file stores more bits per pixel",
          "option:rtg-2026:m22:aula-03:rg:b": "Whether exposure technique fit the body part",
          "option:rtg-2026:m22:aula-03:rg:c": "Whether the patient's name displays cleanly on screen",
          "option:rtg-2026:m22:aula-03:rg:d": "Whether the monitor reveals subtle shade differences"
        },
        "feedback": {
          "correct": "Right: seeing the inner patch confirms the monitor separates small contrast steps.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the viewing room, a newly installed lamp reflects directly off the monitor. What do you do?",
        "options": {
          "option:rtg-2026:m22:aula-03:rt:a": "Twist the monitor around on my own to dodge the glare",
          "option:rtg-2026:m22:aula-03:rt:b": "Report the reflection and let my supervisor decide",
          "option:rtg-2026:m22:aula-03:rt:c": "Ignore it because the image file itself stays unchanged",
          "option:rtg-2026:m22:aula-03:rt:d": "Boost screen brightness until it overpowers the reflection"
        },
        "feedback": {
          "correct": "Right: you report the glare and let supervision decide how to address room lighting.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m22:aula-04": {
      "hook": "Finish the sentence: the worklist displays the scheduled order on the ...",
      "guided": {
        "prompt": "At which stage does the order appear for the operator about to acquire the image?",
        "options": {
          "option:rtg-2026:m22:aula-04:rg:a": "In the image archive after the exam ends",
          "option:rtg-2026:m22:aula-04:rg:b": "On the viewing workstation before the exam",
          "option:rtg-2026:m22:aula-04:rg:c": "Inside the DICOM header of an unacquired image",
          "option:rtg-2026:m22:aula-04:rg:d": "On the x-ray unit's worklist"
        },
        "feedback": {
          "correct": "Right: the worklist presents the order so the operator can select the exam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Which stage sends the completed image to the image archive?",
        "options": {
          "option:rtg-2026:m22:aula-04:rt:a": "The worklist",
          "option:rtg-2026:m22:aula-04:rt:b": "The x-ray unit",
          "option:rtg-2026:m22:aula-04:rt:c": "The viewing workstation",
          "option:rtg-2026:m22:aula-04:rt:d": "Registration and order entry"
        },
        "feedback": {
          "correct": "Right: the x-ray unit adds acquisition data and transmits the DICOM file.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m22:aula-05": {
      "hook": "Finish the sentence: with lossless compression, the restored image comes back ...",
      "guided": {
        "prompt": "What does lossless compression return when the file is opened?",
        "options": {
          "option:rtg-2026:m22:aula-05:rg:a": "An image with some original data removed",
          "option:rtg-2026:m22:aula-05:rg:b": "A file always smaller than any other method",
          "option:rtg-2026:m22:aula-05:rg:c": "An image identical to the original",
          "option:rtg-2026:m22:aula-05:rg:d": "An image with the patient's name removed"
        },
        "feedback": {
          "correct": "Right: lossless compression preserves every pixel value intact.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Who decides how much lossy compression is allowed for a given study?",
        "options": {
          "option:rtg-2026:m22:aula-05:rt:a": "The facility, through its policies",
          "option:rtg-2026:m22:aula-05:rt:b": "Whoever exports the copy, each time",
          "option:rtg-2026:m22:aula-05:rt:c": "The workstation monitor manufacturer",
          "option:rtg-2026:m22:aula-05:rt:d": "The image archive on its own"
        },
        "feedback": {
          "correct": "Right: anyone exporting a study follows the rules set by the facility.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m22:aula-06": {
      "hook": "Finish the sentence: during system downtime, I alert, describe, and follow the ...",
      "guided": {
        "prompt": "What do you follow when a system along the imaging order path goes down?",
        "options": {
          "option:rtg-2026:m22:aula-06:rg:a": "Whichever workaround feels fastest right now",
          "option:rtg-2026:m22:aula-06:rg:b": "The facility's written downtime procedure",
          "option:rtg-2026:m22:aula-06:rg:c": "Last shift's routine recalled from memory",
          "option:rtg-2026:m22:aula-06:rg:d": "A routine used at a different clinic earlier"
        },
        "feedback": {
          "correct": "Right: the facility defines the procedure in writing, and you follow it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The viewing workstation will not open, though the archive is still storing images. What do you do?",
        "options": {
          "option:rtg-2026:m22:aula-06:rt:a": "Alert my supervisor and describe what stopped",
          "option:rtg-2026:m22:aula-06:rt:b": "Repeat the x-ray so we have another copy of the image",
          "option:rtg-2026:m22:aula-06:rt:c": "Copy the studies onto a personal USB drive",
          "option:rtg-2026:m22:aula-06:rt:d": "Merge the patient's studies into another file"
        },
        "feedback": {
          "correct": "Right: you alert and describe, and the facility's procedure guides the next steps.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
