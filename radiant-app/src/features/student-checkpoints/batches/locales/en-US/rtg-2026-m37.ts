// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M37_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m37",
  "unitId": "unit:rtg-2026:m37",
  "contentVersion": "rtg-2026-m37-v1",
  "locale": "en-US",
  "materialSha256": "75df7dbfadf5c0c242578c4c44d73a3c2704959a7fe34837b9f0903b25994380",
  "presentation": {
    "title": "A teaching copy",
    "description": "Inspect a simulated export before submitting it for review.",
    "unitTitle": "A teaching copy",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit A teaching copy."
    }
  },
  "activities": {
    "activity:rtg-2026:m37:aula-01": {
      "step:rtg-2026:m37:aula-01:abertura": {
        "kind": "presentation",
        "title": "Original and derivative",
        "body": "Today you will learn to choose where to apply de-identification.",
        "dialogue": {
          "setting": "Teaching workstation",
          "lines": [
            {
              "text": "I opened two identical files."
            },
            {
              "text": "Check the path before editing."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-01:conceito": {
        "kind": "presentation",
        "title": "Original and derivative",
        "body": "The clinical archive retains the original. Prepare an authorized teaching copy in a controlled workspace. Even after processing, keep the copy under control pending review.",
        "keyPoints": [
          "Editing a derivative protects the source.",
          "The original retains data used for care."
        ]
      },
      "interaction:rtg-2026:m37:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In an authorized drill, which file gets the teaching edits?",
        "help": "Find the isolated duplicate.",
        "feedback": {
          "correct": "Editing a derivative protects the source.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In an authorized drill, which file gets the teaching edits?",
        "options": {
          "option:rtg-2026:m37:aula-01:i1:a": {
            "label": "The working copy",
            "explanation": "Editing a derivative protects the source."
          },
          "option:rtg-2026:m37:aula-01:i1:b": {
            "label": "The clinical original",
            "explanation": "The source stays available for care."
          },
          "option:rtg-2026:m37:aula-01:i1:c": {
            "label": "The restricted folder",
            "explanation": "Permissions control who gets in."
          },
          "option:rtg-2026:m37:aula-01:i1:d": {
            "label": "Final review",
            "explanation": "Review looks for remaining risks."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Which target belongs in the cleaning task?",
        "help": "Protect clinical history.",
        "feedback": {
          "correct": "The duplicate stays separate from the archive.",
          "incorrect": "Editing the source would change clinical retrieval."
        },
        "prompt": "Which target belongs in the cleaning task?",
        "segments": [
          "Cleaning will run on the ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m37:aula-01:i2:3": "public folder",
          "token:rtg-2026:m37:aula-01:i2:2": "clinical source file",
          "token:rtg-2026:m37:aula-01:i2:1": "isolated copy"
        }
      },
      "interaction:rtg-2026:m37:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you prepare an authorized package from clinical storage?",
        "help": "Check origin before copying.",
        "feedback": {
          "correct": "Final inspection uses the processed version.",
          "incorrect": "Without a duplicate, editing threatens the original."
        },
        "prompt": "How do you prepare an authorized package from clinical storage?",
        "items": {
          "item:rtg-2026:m37:aula-01:i3:2": "Create restricted copy",
          "item:rtg-2026:m37:aula-01:i3:1": "Identify source",
          "item:rtg-2026:m37:aula-01:i3:3": "Process copy",
          "item:rtg-2026:m37:aula-01:i3:4": "Review processed output"
        }
      },
      "interaction:rtg-2026:m37:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda found matching filenames. How can she avoid editing the source?",
        "help": "Use directory location.",
        "feedback": {
          "correct": "Paths distinguish identically named files.",
          "incorrect": "A filename can survive copying."
        },
        "prompt": "Duda found matching filenames. How can she avoid editing the source?",
        "turns": {
          "turn:rtg-2026:m37:aula-01:i4:1": {
            "line": "Pick by name?",
            "options": {
              "option:rtg-2026:m37:aula-01:i4:1a": {
                "label": "Pick the first entry.",
                "reply": "That's clinical."
              },
              "option:rtg-2026:m37:aula-01:i4:1b": {
                "label": "Check paths.",
                "reply": "I see two folders."
              }
            }
          },
          "turn:rtg-2026:m37:aula-01:i4:2": {
            "line": "Can I project now?",
            "options": {
              "option:rtg-2026:m37:aula-01:i4:2a": {
                "label": "Wait for review.",
                "reply": "I'll turn it off."
              },
              "option:rtg-2026:m37:aula-01:i4:2b": {
                "label": "Show just the first screen.",
                "reply": "There's data in a corner."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What does each teaching station resource do?",
        "help": "Separate files from storage locations.",
        "feedback": {
          "correct": "The folder restricts material access.",
          "incorrect": "Review examines content even in restricted storage."
        },
        "prompt": "What does each teaching station resource do?",
        "pairs": {
          "pair:rtg-2026:m37:aula-01:i5:1": {
            "left": "Final review",
            "right": "evaluates the output"
          },
          "pair:rtg-2026:m37:aula-01:i5:2": {
            "left": "The restricted folder",
            "right": "limits access"
          },
          "pair:rtg-2026:m37:aula-01:i5:3": {
            "left": "The clinical original",
            "right": "preserves history"
          },
          "pair:rtg-2026:m37:aula-01:i5:4": {
            "left": "The working copy",
            "right": "undergoes processing"
          }
        }
      },
      "step:rtg-2026:m37:aula-01:fecho": {
        "kind": "presentation",
        "title": "Teaching workstation",
        "body": "Before leaving the station, check that the teaching package remains separate from the clinical source."
      }
    },
    "activity:rtg-2026:m37:aula-02": {
      "step:rtg-2026:m37:aula-02:abertura": {
        "kind": "presentation",
        "title": "Visible and private attributes",
        "body": "Today you will learn to identify fields requiring processing or review.",
        "dialogue": {
          "setting": "Attribute list",
          "lines": [
            {
              "text": "The viewer shows only a name."
            },
            {
              "text": "Open the attribute list too."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-02:conceito": {
        "kind": "presentation",
        "title": "Visible and private attributes",
        "body": "A viewer shows selected fields. A private attribute may carry text even when absent from the screen. Consider retaining private data only if the option permits it and the content is known to be safe.",
        "keyPoints": [
          "A name exposes identity in the list.",
          "A private field requires knowing what its creator stores there."
        ]
      },
      "interaction:rtg-2026:m37:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which field in the export tells you directly what the person is called?",
        "help": "Look for personal naming.",
        "feedback": {
          "correct": "A name exposes identity in the list.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which field in the export tells you directly what the person is called?",
        "options": {
          "option:rtg-2026:m37:aula-02:i1:a": {
            "label": "The free comment",
            "explanation": "Prose allows unexpected details."
          },
          "option:rtg-2026:m37:aula-02:i1:b": {
            "label": "The name",
            "explanation": "A name exposes identity in the list."
          },
          "option:rtg-2026:m37:aula-02:i1:c": {
            "label": "The private field",
            "explanation": "Private origin cannot establish safety."
          },
          "option:rtg-2026:m37:aula-02:i1:d": {
            "label": "The record number",
            "explanation": "A code may help locate a person."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: How should Duda handle an undocumented attribute?",
        "help": "Origin says little about value.",
        "feedback": {
          "correct": "Retention depends on profile and content.",
          "incorrect": "Unknown values preclude a safety claim."
        },
        "prompt": "How should Duda handle an undocumented attribute?",
        "turns": {
          "turn:rtg-2026:m37:aula-02:i2:1": {
            "line": "Does private mean safe?",
            "options": {
              "option:rtg-2026:m37:aula-02:i2:1a": {
                "label": "Inspect it.",
                "reply": "I found a sentence."
              },
              "option:rtg-2026:m37:aula-02:i2:1b": {
                "label": "Keep it unchecked.",
                "reply": "The value stayed hidden."
              }
            }
          },
          "turn:rtg-2026:m37:aula-02:i2:2": {
            "line": "No documentation. Keep it?",
            "options": {
              "option:rtg-2026:m37:aula-02:i2:2a": {
                "label": "Keep just in case.",
                "reply": "Text went unchecked."
              },
              "option:rtg-2026:m37:aula-02:i2:2b": {
                "label": "Hold off.",
                "reply": "I'll check the profile."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Which fields already identify someone and which depend on the text found?",
        "help": "The code opens a chart.",
        "feedback": {
          "correct": "Name and number point to the person.",
          "incorrect": "A comment may include or omit personal details."
        },
        "prompt": "Which fields already identify someone and which depend on the text found?",
        "categories": {
          "group:rtg-2026:m37:aula-02:i3:a": "Known link",
          "group:rtg-2026:m37:aula-02:i3:b": "Content to investigate"
        },
        "items": {
          "item:rtg-2026:m37:aula-02:i3:4": "The free comment",
          "item:rtg-2026:m37:aula-02:i3:1": "The name",
          "item:rtg-2026:m37:aula-02:i3:3": "The record number",
          "item:rtg-2026:m37:aula-02:i3:2": "The private field"
        }
      },
      "interaction:rtg-2026:m37:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What stands out in each row Duda opened?",
        "help": "Separate names from lookup keys.",
        "feedback": {
          "correct": "Each field offers a different clue.",
          "incorrect": "A private attribute may be absent from the viewer."
        },
        "prompt": "What stands out in each row Duda opened?",
        "pairs": {
          "pair:rtg-2026:m37:aula-02:i4:1": {
            "left": "The record number",
            "right": "links to a chart"
          },
          "pair:rtg-2026:m37:aula-02:i4:2": {
            "left": "The private field",
            "right": "requires content review"
          },
          "pair:rtg-2026:m37:aula-02:i4:3": {
            "left": "The name",
            "right": "identifies directly"
          },
          "pair:rtg-2026:m37:aula-02:i4:4": {
            "left": "The free comment",
            "right": "may contain clues"
          }
        }
      },
      "interaction:rtg-2026:m37:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Which claims about the exported list belong in the report?",
        "help": "Consider fields the viewer skips.",
        "feedback": {
          "correct": "You checked display limitations.",
          "incorrect": "A display filter can hide saved values."
        },
        "prompt": "Which claims about the exported list belong in the report?",
        "statements": {
          "statement:rtg-2026:m37:aula-02:i5:1": {
            "text": "Hiding deletes a value.",
            "explanation": "Files can retain hidden content."
          },
          "statement:rtg-2026:m37:aula-02:i5:2": {
            "text": "Profiles guide cleaning.",
            "explanation": "Different fields have specific actions."
          },
          "statement:rtg-2026:m37:aula-02:i5:3": {
            "text": "Private means anonymous.",
            "explanation": "Private fields may hold names."
          },
          "statement:rtg-2026:m37:aula-02:i5:4": {
            "text": "Every code is harmless.",
            "explanation": "Some codes support direct lookup."
          },
          "statement:rtg-2026:m37:aula-02:i5:5": {
            "text": "Viewers select fields.",
            "explanation": "Screens may show only part of the list."
          },
          "statement:rtg-2026:m37:aula-02:i5:6": {
            "text": "Notes warrant reading.",
            "explanation": "Free writing can include identifiers."
          }
        }
      },
      "step:rtg-2026:m37:aula-02:fecho": {
        "kind": "presentation",
        "title": "Attribute list",
        "body": "If private field documentation is missing, raise the issue before deciding to keep the field."
      }
    },
    "activity:rtg-2026:m37:aula-03": {
      "step:rtg-2026:m37:aula-03:abertura": {
        "kind": "presentation",
        "title": "Text in pixels",
        "body": "Today you will learn to distinguish a matrix inscription from an attribute.",
        "dialogue": {
          "setting": "Digital bench",
          "lines": [
            {
              "text": "I removed the header name."
            },
            {
              "text": "I still see letters in the matrix."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-03:conceito": {
        "kind": "presentation",
        "title": "Text in pixels",
        "body": "Text can be part of the pixel values themselves. Editing attributes leaves those values intact. Inspect the decoded copy without graphics and verify the result in every affected frame.",
        "keyPoints": [
          "Embedded marks belong to visual data.",
          "The name attribute sits apart from matrix values."
        ]
      },
      "interaction:rtg-2026:m37:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Where should you investigate letters in decoded grid values?",
        "help": "Find cells forming strokes.",
        "feedback": {
          "correct": "Embedded marks belong to visual data.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Where should you investigate letters in decoded grid values?",
        "options": {
          "option:rtg-2026:m37:aula-03:i1:a": {
            "label": "The display mask",
            "explanation": "Screen covers preserve underlying values."
          },
          "option:rtg-2026:m37:aula-03:i1:b": {
            "label": "Final inspection",
            "explanation": "Reopening output helps detect residue."
          },
          "option:rtg-2026:m37:aula-03:i1:c": {
            "label": "The matrix",
            "explanation": "Embedded marks belong to visual data."
          },
          "option:rtg-2026:m37:aula-03:i1:d": {
            "label": "The header",
            "explanation": "Names can occupy separate fields."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Animated explanation: What stays on the board when the tag leaves?",
        "help": "Watch the grid corner.",
        "feedback": {
          "correct": "Marks can vary between frames.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What stays on the board when the tag leaves?",
        "question": "In another multiframe file, where should you seek embedded text?",
        "steps": {
          "frame:rtg-2026:m37:aula-03:i2:1": {
            "caption": "One mark occupies two places.",
            "description": "A tilted tiled board has a diamond of amber cells at the upper left. Clipped to the top edge, a blue tag carries another amber diamond."
          },
          "frame:rtg-2026:m37:aula-03:i2:2": {
            "caption": "The tag detaches.",
            "description": "The clip on the top edge is empty, without the blue tag. The diamond of amber cells is still on the board."
          },
          "frame:rtg-2026:m37:aula-03:i2:3": {
            "caption": "The second mark remains in the grid.",
            "description": "The board appears face on and close up, with the clip empty. Thirteen amber cells form the diamond, in rows of 1, 3, 5, 3 and 1."
          }
        },
        "options": {
          "option:rtg-2026:m37:aula-03:i2:a": {
            "label": "In the folder list",
            "explanation": "Directories give locations."
          },
          "option:rtg-2026:m37:aula-03:i2:b": {
            "label": "In each frame's pixels",
            "explanation": "Marks can vary between frames."
          },
          "option:rtg-2026:m37:aula-03:i2:c": {
            "label": "Only in the first series title",
            "explanation": "Titles describe whole series."
          },
          "option:rtg-2026:m37:aula-03:i2:d": {
            "label": "In the creation date",
            "explanation": "Dates locate files in time."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: How does each digital bench component work?",
        "help": "Think what leaves with the tag.",
        "feedback": {
          "correct": "You separated storage from display.",
          "incorrect": "The strip sits above stored values."
        },
        "prompt": "How does each digital bench component work?",
        "pairs": {
          "pair:rtg-2026:m37:aula-03:i3:1": {
            "left": "The display mask",
            "right": "covers the inscription"
          },
          "pair:rtg-2026:m37:aula-03:i3:2": {
            "left": "The matrix",
            "right": "stores pixels"
          },
          "pair:rtg-2026:m37:aula-03:i3:3": {
            "left": "Final inspection",
            "right": "checks the result"
          },
          "pair:rtg-2026:m37:aula-03:i3:4": {
            "left": "The header",
            "right": "groups attributes"
          }
        }
      },
      "interaction:rtg-2026:m37:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda covered letters in the viewer. How can she test the copy?",
        "help": "Reopen without the cover.",
        "feedback": {
          "correct": "Review reveals marks under the filter.",
          "incorrect": "A screenshot captures only the cover effect."
        },
        "prompt": "Duda covered letters in the viewer. How can she test the copy?",
        "turns": {
          "turn:rtg-2026:m37:aula-03:i4:1": {
            "line": "Screenshot enough?",
            "options": {
              "option:rtg-2026:m37:aula-03:i4:1a": {
                "label": "Keep only the screenshot.",
                "reply": "The file stayed closed."
              },
              "option:rtg-2026:m37:aula-03:i4:1b": {
                "label": "Check pixels.",
                "reply": "Letters came back."
              }
            }
          },
          "turn:rtg-2026:m37:aula-03:i4:2": {
            "line": "Send the package?",
            "options": {
              "option:rtg-2026:m37:aula-03:i4:2a": {
                "label": "Hold it.",
                "reply": "I'll seek review."
              },
              "option:rtg-2026:m37:aula-03:i4:2b": {
                "label": "Send with the strip.",
                "reply": "The filter is local."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: What is missing in the note about the board corner?",
        "help": "Look at the diamond material.",
        "feedback": {
          "correct": "The figure persists in colored cells.",
          "incorrect": "The blue support already left the board."
        },
        "prompt": "What is missing in the note about the board corner?",
        "segments": [
          "The remaining mark belongs to ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m37:aula-03:i5:3": "the folder name",
          "token:rtg-2026:m37:aula-03:i5:2": "the detached tag",
          "token:rtg-2026:m37:aula-03:i5:1": "the grid"
        }
      },
      "step:rtg-2026:m37:aula-03:fecho": {
        "kind": "presentation",
        "title": "Digital bench",
        "body": "Reopen the derivative and examine later frames before concluding pixel inspection."
      }
    },
    "activity:rtg-2026:m37:aula-04": {
      "step:rtg-2026:m37:aula-04:abertura": {
        "kind": "presentation",
        "title": "Layers and annotations",
        "body": "Today you will learn to locate marks after hiding a caption.",
        "dialogue": {
          "setting": "Review station",
          "lines": [
            {
              "text": "I hid the caption and an arrow stayed."
            },
            {
              "text": "Let's test layers separately."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-04:conceito": {
        "kind": "presentation",
        "title": "Layers and annotations",
        "body": "An arrow may come from a separate graphic. Change one layer at a time on a test copy and observe the difference. Appearance alone cannot establish storage location or whether a mark identifies someone.",
        "keyPoints": [
          "An arrow may be a separate object.",
          "The viewer builds captions from file fields."
        ]
      },
      "interaction:rtg-2026:m37:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: An arrow disappears with graphics off. Which layer warrants review?",
        "help": "Recall which control changed.",
        "feedback": {
          "correct": "An arrow may be a separate object.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "An arrow disappears with graphics off. Which layer warrants review?",
        "options": {
          "option:rtg-2026:m37:aula-04:i1:a": {
            "label": "The viewer caption",
            "explanation": "A caption may reproduce attributes."
          },
          "option:rtg-2026:m37:aula-04:i1:b": {
            "label": "The decoded matrix",
            "explanation": "Cell patterns persist without graphics."
          },
          "option:rtg-2026:m37:aula-04:i1:c": {
            "label": "The presentation file",
            "explanation": "A linked object can restore annotations."
          },
          "option:rtg-2026:m37:aula-04:i1:d": {
            "label": "The graphics layer",
            "explanation": "An arrow may be a separate object."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparison: Which practice image has letters in the upper corners?",
        "help": "Look along the margins above the shoulders.",
        "feedback": {
          "correct": "Margin letters merit inspection without establishing their storage layer.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which practice image has letters in the upper corners?",
        "options": {
          "option:rtg-2026:m37:aula-04:i2:a": {
            "label": "Frontal view",
            "explanation": "Margin letters merit inspection without establishing their storage layer.",
            "imageAlt": "Grayscale chest radiograph in portrait format. The upper corners carry the text markers Dx, on the viewer’s left, and Sin, on the right."
          },
          "option:rtg-2026:m37:aula-04:i2:b": {
            "label": "Side view",
            "explanation": "The side contour stands out, but look for letters at the top edge.",
            "imageAlt": "Grayscale chest radiograph in portrait format. There are no visible text markers."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you test hiding just the caption on a copy?",
        "help": "Keep the initial view for comparison.",
        "feedback": {
          "correct": "Changing one control isolates its effect.",
          "incorrect": "Switching everything off obscures the cause."
        },
        "prompt": "How do you test hiding just the caption on a copy?",
        "items": {
          "item:rtg-2026:m37:aula-04:i3:1": "Record initial view",
          "item:rtg-2026:m37:aula-04:i3:2": "Hide only the caption",
          "item:rtg-2026:m37:aula-04:i3:4": "Log observed differences",
          "item:rtg-2026:m37:aula-04:i3:3": "Compare with initial view"
        }
      },
      "interaction:rtg-2026:m37:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda sees a margin letter. What can she conclude?",
        "help": "Distinguish sight from identification.",
        "feedback": {
          "correct": "The letter identifies a spot to inspect.",
          "incorrect": "Letter shape cannot establish origin."
        },
        "prompt": "Duda sees a margin letter. What can she conclude?",
        "turns": {
          "turn:rtg-2026:m37:aula-04:i4:1": {
            "line": "Is it a name?",
            "options": {
              "option:rtg-2026:m37:aula-04:i4:1a": {
                "label": "Unclear.",
                "reply": "I see one letter."
              },
              "option:rtg-2026:m37:aula-04:i4:1b": {
                "label": "It's a signature.",
                "reply": "There are no other letters."
              }
            }
          },
          "turn:rtg-2026:m37:aula-04:i4:2": {
            "line": "Is it in the pixels?",
            "options": {
              "option:rtg-2026:m37:aula-04:i4:2a": {
                "label": "Judge by appearance.",
                "reply": "It looks printed."
              },
              "option:rtg-2026:m37:aula-04:i4:2b": {
                "label": "Test the base.",
                "reply": "I'll isolate it."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: How do display tools match clues from the layer test?",
        "help": "Think what a presentation restores.",
        "feedback": {
          "correct": "Presentations can reapply annotations.",
          "incorrect": "A footer date might come from automatic captions."
        },
        "prompt": "How do display tools match clues from the layer test?",
        "pairs": {
          "pair:rtg-2026:m37:aula-04:i5:1": {
            "left": "The viewer caption",
            "right": "displays fields on screen"
          },
          "pair:rtg-2026:m37:aula-04:i5:2": {
            "left": "The presentation file",
            "right": "stores display instructions"
          },
          "pair:rtg-2026:m37:aula-04:i5:3": {
            "left": "The graphics layer",
            "right": "may hold arrows"
          },
          "pair:rtg-2026:m37:aula-04:i5:4": {
            "left": "The decoded matrix",
            "right": "reveals embedded marks"
          }
        }
      },
      "step:rtg-2026:m37:aula-04:fecho": {
        "kind": "presentation",
        "title": "Review station",
        "body": "When a mark disappears, log which control changed and check what remains in the file."
      }
    },
    "activity:rtg-2026:m37:aula-05": {
      "step:rtg-2026:m37:aula-05:abertura": {
        "kind": "presentation",
        "title": "Series still linked",
        "body": "Today you will learn to trace references after identifier replacement.",
        "dialogue": {
          "setting": "Series map",
          "lines": [
            {
              "text": "The second series lost its target."
            },
            {
              "text": "Which key does it still seek?"
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-05:conceito": {
        "kind": "presentation",
        "title": "Series still linked",
        "body": "When a profile requires replacing a unique identifier, use a consistent replacement across references to that object. Test that each expected link in the copy reaches its target without exposing the mapping table.",
        "keyPoints": [
          "Mapping makes replacement consistent.",
          "The reference holds the key leading to the other object."
        ]
      },
      "interaction:rtg-2026:m37:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which protected resource helps repeat the blue key replacement?",
        "help": "Find the previous mapping.",
        "feedback": {
          "correct": "Mapping makes replacement consistent.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which protected resource helps repeat the blue key replacement?",
        "options": {
          "option:rtg-2026:m37:aula-05:i1:a": {
            "label": "The restricted map",
            "explanation": "Mapping makes replacement consistent."
          },
          "option:rtg-2026:m37:aula-05:i1:b": {
            "label": "The reference",
            "explanation": "Links use the target object's key."
          },
          "option:rtg-2026:m37:aula-05:i1:c": {
            "label": "A collision",
            "explanation": "Sharing a key across distinct objects creates ambiguity."
          },
          "option:rtg-2026:m37:aula-05:i1:d": {
            "label": "A broken reference",
            "explanation": "An old key can lack a match."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: How do you read the series map symbols?",
        "help": "An arrow needs a target.",
        "feedback": {
          "correct": "You distinguished a link from link failure.",
          "incorrect": "A collision leaves competing targets for one key."
        },
        "prompt": "How do you read the series map symbols?",
        "pairs": {
          "pair:rtg-2026:m37:aula-05:i2:1": {
            "left": "A broken reference",
            "right": "loses its target"
          },
          "pair:rtg-2026:m37:aula-05:i2:2": {
            "left": "A collision",
            "right": "confuses distinct targets"
          },
          "pair:rtg-2026:m37:aula-05:i2:3": {
            "left": "The reference",
            "right": "points to another object"
          },
          "pair:rtg-2026:m37:aula-05:i2:4": {
            "left": "The restricted map",
            "right": "pairs old and new keys"
          }
        }
      },
      "interaction:rtg-2026:m37:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Blue became green. How do you update the arrow to the same target?",
        "help": "Follow the existing substitution.",
        "feedback": {
          "correct": "The arrow follows the target's new key.",
          "incorrect": "A third color would create an orphan reference."
        },
        "prompt": "Blue became green. How do you update the arrow to the same target?",
        "segments": [
          "The arrow should seek the ",
          " key."
        ],
        "tokens": {
          "token:rtg-2026:m37:aula-05:i3:2": "original blue",
          "token:rtg-2026:m37:aula-05:i3:3": "brand new orange",
          "token:rtg-2026:m37:aula-05:i3:1": "green"
        }
      },
      "interaction:rtg-2026:m37:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda wants to attach the table to class material. How can links survive?",
        "help": "Separate private mapping from copy links.",
        "feedback": {
          "correct": "Consistent links work without sharing the map.",
          "incorrect": "The table can reconnect a copy to its source."
        },
        "prompt": "Duda wants to attach the table to class material. How can links survive?",
        "turns": {
          "turn:rtg-2026:m37:aula-05:i4:1": {
            "line": "Send the map?",
            "options": {
              "option:rtg-2026:m37:aula-05:i4:1a": {
                "label": "Add it to class files.",
                "reply": "Students will see pairs."
              },
              "option:rtg-2026:m37:aula-05:i4:1b": {
                "label": "Restrict it.",
                "reply": "It stayed locked."
              }
            }
          },
          "turn:rtg-2026:m37:aula-05:i4:2": {
            "line": "How do I check the arrow?",
            "options": {
              "option:rtg-2026:m37:aula-05:i4:2a": {
                "label": "Follow it.",
                "reply": "It opened the target."
              },
              "option:rtg-2026:m37:aula-05:i4:2b": {
                "label": "Compare colors only.",
                "reply": "I didn't test opening."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you fix the practice reference with the approved map?",
        "help": "Identify the lookup key first.",
        "feedback": {
          "correct": "Target testing validates the change in the copy.",
          "incorrect": "Finding a new key depends on mapping."
        },
        "prompt": "How do you fix the practice reference with the approved map?",
        "items": {
          "item:rtg-2026:m37:aula-05:i5:1": "Read old reference",
          "item:rtg-2026:m37:aula-05:i5:4": "Test updated link",
          "item:rtg-2026:m37:aula-05:i5:2": "Find pair in map",
          "item:rtg-2026:m37:aula-05:i5:3": "Apply new key"
        }
      },
      "step:rtg-2026:m37:aula-05:fecho": {
        "kind": "presentation",
        "title": "Series map",
        "body": "Test navigation between series in the copy with the private table outside the package."
      }
    },
    "activity:rtg-2026:m37:aula-06": {
      "step:rtg-2026:m37:aula-06:abertura": {
        "kind": "presentation",
        "title": "Residual risk",
        "body": "Today you will learn to recognize indirect clues before forwarding a copy.",
        "dialogue": {
          "setting": "Review queue",
          "lines": [
            {
              "text": "The name field is blank."
            },
            {
              "text": "Read the entire description."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-06:conceito": {
        "kind": "presentation",
        "title": "Residual risk",
        "body": "A rare occupation combined with a known event can make someone recognizable even without a name. Hold the copy for contextual review and limit content to what the lesson needs.",
        "keyPoints": [
          "Few people perform that role.",
          "Keeping only necessary details reduces biographical clues."
        ]
      },
      "interaction:rtg-2026:m37:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which job clue might narrow the group to one person?",
        "help": "Consider how many hold the job.",
        "feedback": {
          "correct": "Few people perform that role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which job clue might narrow the group to one person?",
        "options": {
          "option:rtg-2026:m37:aula-06:i1:a": {
            "label": "A distribution hold",
            "explanation": "Uncertainty warrants delaying release."
          },
          "option:rtg-2026:m37:aula-06:i1:b": {
            "label": "A rare occupation",
            "explanation": "Few people perform that role."
          },
          "option:rtg-2026:m37:aula-06:i1:c": {
            "label": "Minimization",
            "explanation": "Removing excess limits clues."
          },
          "option:rtg-2026:m37:aula-06:i1:d": {
            "label": "A known event",
            "explanation": "People may recall the occasion."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda found a biography at the end of the series. What now?",
        "help": "Consider the teaching purpose.",
        "feedback": {
          "correct": "The text exceeds teaching needs.",
          "incorrect": "An empty name field leaves other clues."
        },
        "prompt": "Duda found a biography at the end of the series. What now?",
        "turns": {
          "turn:rtg-2026:m37:aula-06:i2:1": {
            "line": "Does the story help?",
            "options": {
              "option:rtg-2026:m37:aula-06:i2:1a": {
                "label": "Trim it.",
                "reply": "I kept the topic."
              },
              "option:rtg-2026:m37:aula-06:i2:1b": {
                "label": "Keep the whole story.",
                "reply": "The job remains."
              }
            }
          },
          "turn:rtg-2026:m37:aula-06:i2:2": {
            "line": "I still recognize them.",
            "options": {
              "option:rtg-2026:m37:aula-06:i2:2a": {
                "label": "Send without names.",
                "reply": "Clues remain."
              },
              "option:rtg-2026:m37:aula-06:i2:2b": {
                "label": "Seek review.",
                "reply": "I paused sharing."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Which cards show clues and which describe protective measures?",
        "help": "Look for actions limiting release.",
        "feedback": {
          "correct": "Measures reduce exposure of details.",
          "incorrect": "A memorable event can aid recognition."
        },
        "prompt": "Which cards show clues and which describe protective measures?",
        "categories": {
          "group:rtg-2026:m37:aula-06:i3:a": "Indirect clue",
          "group:rtg-2026:m37:aula-06:i3:b": "Protective measure"
        },
        "items": {
          "item:rtg-2026:m37:aula-06:i3:2": "Minimization",
          "item:rtg-2026:m37:aula-06:i3:3": "A known event",
          "item:rtg-2026:m37:aula-06:i3:1": "A rare occupation",
          "item:rtg-2026:m37:aula-06:i3:4": "A distribution hold"
        }
      },
      "interaction:rtg-2026:m37:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: How do the four elements affect biography review?",
        "help": "One suspends delivery.",
        "feedback": {
          "correct": "You linked each clue to its reach.",
          "incorrect": "Trimming detail and holding release differ."
        },
        "prompt": "How do the four elements affect biography review?",
        "pairs": {
          "pair:rtg-2026:m37:aula-06:i4:1": {
            "left": "A known event",
            "right": "enables cross-checking"
          },
          "pair:rtg-2026:m37:aula-06:i4:2": {
            "left": "Minimization",
            "right": "reduces unnecessary detail"
          },
          "pair:rtg-2026:m37:aula-06:i4:3": {
            "left": "A rare occupation",
            "right": "narrows the group"
          },
          "pair:rtg-2026:m37:aula-06:i4:4": {
            "left": "A distribution hold",
            "right": "pauses distribution"
          }
        }
      },
      "interaction:rtg-2026:m37:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Which final audit notes account for residual risk?",
        "help": "Consider combinations of details.",
        "feedback": {
          "correct": "Context affects identifiability.",
          "incorrect": "One cleaning pass cannot guarantee anonymity."
        },
        "prompt": "Which final audit notes account for residual risk?",
        "statements": {
          "statement:rtg-2026:m37:aula-06:i5:1": {
            "text": "Another review may help.",
            "explanation": "A second reading spots details."
          },
          "statement:rtg-2026:m37:aula-06:i5:2": {
            "text": "Descriptions need care.",
            "explanation": "Free text may mention people."
          },
          "statement:rtg-2026:m37:aula-06:i5:3": {
            "text": "Every story is needed.",
            "explanation": "The lesson has a defined purpose."
          },
          "statement:rtg-2026:m37:aula-06:i5:4": {
            "text": "One strip fixes everything.",
            "explanation": "Covered data can remain intact."
          },
          "statement:rtg-2026:m37:aula-06:i5:5": {
            "text": "No name means no risk.",
            "explanation": "Occupation can still identify someone."
          },
          "statement:rtg-2026:m37:aula-06:i5:6": {
            "text": "Dates may give clues.",
            "explanation": "A date can link known facts."
          }
        }
      },
      "step:rtg-2026:m37:aula-06:fecho": {
        "kind": "presentation",
        "title": "Review queue",
        "body": "Read the description from the perspective of someone familiar with the context and flag concerns for review."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m37:aula-01:c1": {
      "prompt": "Which version remains available for future clinical visits?",
      "options": {
        "option:rtg-2026:m37:aula-01:c1:a": "The restricted folder",
        "option:rtg-2026:m37:aula-01:c1:b": "Final review",
        "option:rtg-2026:m37:aula-01:c1:c": "The working copy",
        "option:rtg-2026:m37:aula-01:c1:d": "The clinical original"
      },
      "feedback": {
        "correct": "The original retains data used for care.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-01:c2": {
      "prompt": "Which detail demonstrates output folder access control?",
      "options": {
        "option:rtg-2026:m37:aula-01:c2:a": "Staff process an isolated duplicate.",
        "option:rtg-2026:m37:aula-01:c2:b": "The study stays in clinical storage.",
        "option:rtg-2026:m37:aula-01:c2:c": "Only reviewers can open the directory.",
        "option:rtg-2026:m37:aula-01:c2:d": "Lia inspects the finished package."
      },
      "feedback": {
        "correct": "The restricted folder limits access.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-02:c1": {
      "prompt": "Which nonstandard field needs evaluation before retention?",
      "options": {
        "option:rtg-2026:m37:aula-02:c1:a": "The private field",
        "option:rtg-2026:m37:aula-02:c1:b": "The record number",
        "option:rtg-2026:m37:aula-02:c1:c": "The free comment",
        "option:rtg-2026:m37:aula-02:c1:d": "The name"
      },
      "feedback": {
        "correct": "A private field requires knowing what its creator stores there.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-02:c2": {
      "prompt": "Which test demonstrates linkage by record number?",
      "options": {
        "option:rtg-2026:m37:aula-02:c2:a": "A note mentions a rare occupation.",
        "option:rtg-2026:m37:aula-02:c2:b": "The record shows a full name.",
        "option:rtg-2026:m37:aula-02:c2:c": "An unknown attribute contains text.",
        "option:rtg-2026:m37:aula-02:c2:d": "Searching the code opens the chart."
      },
      "feedback": {
        "correct": "The record number links to a chart.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-03:c1": {
      "prompt": "Where would you look for the name field separate from pixels?",
      "options": {
        "option:rtg-2026:m37:aula-03:c1:a": "The matrix",
        "option:rtg-2026:m37:aula-03:c1:b": "The header",
        "option:rtg-2026:m37:aula-03:c1:c": "The display mask",
        "option:rtg-2026:m37:aula-03:c1:d": "Final inspection"
      },
      "feedback": {
        "correct": "The name attribute sits apart from matrix values.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-03:c2": {
      "prompt": "What shows that a strip merely hid the text?",
      "options": {
        "option:rtg-2026:m37:aula-03:c2:a": "Lifting the strip reveals letters again.",
        "option:rtg-2026:m37:aula-03:c2:b": "Lia scans the exported series.",
        "option:rtg-2026:m37:aula-03:c2:c": "Letters occupy cells in the grid.",
        "option:rtg-2026:m37:aula-03:c2:d": "A name appears in the attribute list."
      },
      "feedback": {
        "correct": "The display mask covers the inscription.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-04:c1": {
      "prompt": "What displays a header date in the footer?",
      "options": {
        "option:rtg-2026:m37:aula-04:c1:a": "The presentation file",
        "option:rtg-2026:m37:aula-04:c1:b": "The graphics layer",
        "option:rtg-2026:m37:aula-04:c1:c": "The viewer caption",
        "option:rtg-2026:m37:aula-04:c1:d": "The decoded matrix"
      },
      "feedback": {
        "correct": "The viewer builds captions from file fields.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-04:c2": {
      "prompt": "Which finding places a stroke directly in the matrix?",
      "options": {
        "option:rtg-2026:m37:aula-04:c2:a": "A date vanishes with captions off.",
        "option:rtg-2026:m37:aula-04:c2:b": "A stroke occupies base image pixels.",
        "option:rtg-2026:m37:aula-04:c2:c": "Opening the presentation restores the arrow.",
        "option:rtg-2026:m37:aula-04:c2:d": "The arrow vanishes with graphics off."
      },
      "feedback": {
        "correct": "The decoded matrix reveals embedded marks.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-05:c1": {
      "prompt": "What element of the second series points to the first?",
      "options": {
        "option:rtg-2026:m37:aula-05:c1:a": "A collision",
        "option:rtg-2026:m37:aula-05:c1:b": "A broken reference",
        "option:rtg-2026:m37:aula-05:c1:c": "The restricted map",
        "option:rtg-2026:m37:aula-05:c1:d": "The reference"
      },
      "feedback": {
        "correct": "The reference holds the key leading to the other object.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-05:c2": {
      "prompt": "What suggests a key collision during replacement?",
      "options": {
        "option:rtg-2026:m37:aula-05:c2:a": "The table pairs blue with green.",
        "option:rtg-2026:m37:aula-05:c2:b": "An arrow links series two to series one.",
        "option:rtg-2026:m37:aula-05:c2:c": "Two different targets got the same key.",
        "option:rtg-2026:m37:aula-05:c2:d": "Lookup by the old key fails."
      },
      "feedback": {
        "correct": "A collision confuses distinct targets.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-06:c1": {
      "prompt": "What principle guides cutting an irrelevant biography?",
      "options": {
        "option:rtg-2026:m37:aula-06:c1:a": "Minimization",
        "option:rtg-2026:m37:aula-06:c1:b": "A known event",
        "option:rtg-2026:m37:aula-06:c1:c": "A distribution hold",
        "option:rtg-2026:m37:aula-06:c1:d": "A rare occupation"
      },
      "feedback": {
        "correct": "Keeping only necessary details reduces biographical clues.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-06:c2": {
      "prompt": "Which detail could match a public celebration?",
      "options": {
        "option:rtg-2026:m37:aula-06:c2:a": "The copy awaits restricted review.",
        "option:rtg-2026:m37:aula-06:c2:b": "A note mentions the sole person in that role.",
        "option:rtg-2026:m37:aula-06:c2:c": "Staff remove an irrelevant biography.",
        "option:rtg-2026:m37:aula-06:c2:d": "The description cites a unique festival."
      },
      "feedback": {
        "correct": "A known event enables cross-checking.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m37:aula-01": {
      "hook": "The clinical archive retains the original. Prepare an authorized teaching copy in a controlled workspace.",
      "guided": {
        "prompt": "What indicates someone checked the completed export?",
        "options": {
          "option:rtg-2026:m37:aula-01:rg:a": "Staff process an isolated duplicate.",
          "option:rtg-2026:m37:aula-01:rg:b": "The study stays in clinical storage.",
          "option:rtg-2026:m37:aula-01:rg:c": "Only reviewers can open the directory.",
          "option:rtg-2026:m37:aula-01:rg:d": "Lia inspects the finished package."
        },
        "feedback": {
          "correct": "Final review evaluates the output.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the teaching station, what happens to the working copy?",
        "options": {
          "option:rtg-2026:m37:aula-01:rt:a": "preserves history",
          "option:rtg-2026:m37:aula-01:rt:b": "limits access",
          "option:rtg-2026:m37:aula-01:rt:c": "evaluates the output",
          "option:rtg-2026:m37:aula-01:rt:d": "undergoes processing"
        },
        "feedback": {
          "correct": "Staff process an isolated duplicate.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m37:aula-02": {
      "hook": "A viewer shows selected fields. A private attribute may carry text even when absent from the screen.",
      "guided": {
        "prompt": "Which example reveals an indirect free-text clue?",
        "options": {
          "option:rtg-2026:m37:aula-02:rg:a": "A note mentions a rare occupation.",
          "option:rtg-2026:m37:aula-02:rg:b": "The record shows a full name.",
          "option:rtg-2026:m37:aula-02:rg:c": "An unknown attribute contains text.",
          "option:rtg-2026:m37:aula-02:rg:d": "Searching the code opens the chart."
        },
        "feedback": {
          "correct": "The free comment may contain clues.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On the registration card, what does displaying a full name do?",
        "options": {
          "option:rtg-2026:m37:aula-02:rt:a": "identifies directly",
          "option:rtg-2026:m37:aula-02:rt:b": "requires content review",
          "option:rtg-2026:m37:aula-02:rt:c": "links to a chart",
          "option:rtg-2026:m37:aula-02:rt:d": "may contain clues"
        },
        "feedback": {
          "correct": "The record shows a full name.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m37:aula-03": {
      "hook": "Text can be part of the pixel values themselves. Editing attributes leaves those values intact.",
      "guided": {
        "prompt": "What indicates a post-export review?",
        "options": {
          "option:rtg-2026:m37:aula-03:rg:a": "Lifting the strip reveals letters again.",
          "option:rtg-2026:m37:aula-03:rg:b": "Lia scans the exported series.",
          "option:rtg-2026:m37:aula-03:rg:c": "Letters occupy cells in the grid.",
          "option:rtg-2026:m37:aula-03:rg:d": "A name appears in the attribute list."
        },
        "feedback": {
          "correct": "Final inspection checks the result.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the decoded file, what does the matrix do?",
        "options": {
          "option:rtg-2026:m37:aula-03:rt:a": "checks the result",
          "option:rtg-2026:m37:aula-03:rt:b": "stores pixels",
          "option:rtg-2026:m37:aula-03:rt:c": "groups attributes",
          "option:rtg-2026:m37:aula-03:rt:d": "covers the inscription"
        },
        "feedback": {
          "correct": "Letters occupy cells in the grid.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m37:aula-04": {
      "hook": "An arrow may come from a separate graphic. Change one layer at a time on a test copy and observe the difference.",
      "guided": {
        "prompt": "What points to an annotation linked to a saved presentation?",
        "options": {
          "option:rtg-2026:m37:aula-04:rg:a": "A date vanishes with captions off.",
          "option:rtg-2026:m37:aula-04:rg:b": "A stroke occupies base image pixels.",
          "option:rtg-2026:m37:aula-04:rg:c": "Opening the presentation restores the arrow.",
          "option:rtg-2026:m37:aula-04:rg:d": "The arrow vanishes with graphics off."
        },
        "feedback": {
          "correct": "The presentation file stores display instructions.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the station, what might the graphics layer add?",
        "options": {
          "option:rtg-2026:m37:aula-04:rt:a": "reveals embedded marks",
          "option:rtg-2026:m37:aula-04:rt:b": "stores display instructions",
          "option:rtg-2026:m37:aula-04:rt:c": "may hold arrows",
          "option:rtg-2026:m37:aula-04:rt:d": "displays fields on screen"
        },
        "feedback": {
          "correct": "The arrow vanishes with graphics off.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m37:aula-05": {
      "hook": "When a profile requires replacing a unique identifier, use a consistent replacement across references to that object.",
      "guided": {
        "prompt": "Which symptom indicates an unresolved reference?",
        "options": {
          "option:rtg-2026:m37:aula-05:rg:a": "The table pairs blue with green.",
          "option:rtg-2026:m37:aula-05:rg:b": "An arrow links series two to series one.",
          "option:rtg-2026:m37:aula-05:rg:c": "Two different targets got the same key.",
          "option:rtg-2026:m37:aula-05:rg:d": "Lookup by the old key fails."
        },
        "feedback": {
          "correct": "A broken reference loses its target.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "When processing another series, what does the restricted map do?",
        "options": {
          "option:rtg-2026:m37:aula-05:rt:a": "points to another object",
          "option:rtg-2026:m37:aula-05:rt:b": "confuses distinct targets",
          "option:rtg-2026:m37:aula-05:rt:c": "loses its target",
          "option:rtg-2026:m37:aula-05:rt:d": "pairs old and new keys"
        },
        "feedback": {
          "correct": "The table pairs blue with green.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m37:aula-06": {
      "hook": "A rare occupation combined with a known event can make someone recognizable even without a name.",
      "guided": {
        "prompt": "What keeps the package controlled while doubts remain?",
        "options": {
          "option:rtg-2026:m37:aula-06:rg:a": "The copy awaits restricted review.",
          "option:rtg-2026:m37:aula-06:rg:b": "A note mentions the sole person in that role.",
          "option:rtg-2026:m37:aula-06:rg:c": "Staff remove an irrelevant biography.",
          "option:rtg-2026:m37:aula-06:rg:d": "The description cites a unique festival."
        },
        "feedback": {
          "correct": "A distribution hold pauses distribution.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a small community, how does a rare occupation affect a search?",
        "options": {
          "option:rtg-2026:m37:aula-06:rt:a": "narrows the group",
          "option:rtg-2026:m37:aula-06:rt:b": "reduces unnecessary detail",
          "option:rtg-2026:m37:aula-06:rt:c": "enables cross-checking",
          "option:rtg-2026:m37:aula-06:rt:d": "pauses distribution"
        },
        "feedback": {
          "correct": "A note mentions the sole person in that role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
