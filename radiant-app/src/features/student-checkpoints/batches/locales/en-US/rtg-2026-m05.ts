// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M05_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m05",
  "unitId": "unit:rtg-2026:m05",
  "contentVersion": "rtg-2026-m05-v1",
  "locale": "en-US",
  "materialSha256": "095840ad09468e1ee350efb893402606d3a38a3b02b8f9f23f2b438e913cc635",
  "presentation": {
    "title": "Digital Image Formation",
    "description": "From detector signal to traceable archive: how digital images are acquired, sampled, processed, displayed, and stored without confusing display brightness with dose.",
    "unitTitle": "Digital Image Formation",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Digital Image Formation."
    }
  },
  "activities": {
    "activity:rtg-2026:m05:aula-01": {
      "step:rtg-2026:m05:aula-01:abertura": {
        "kind": "presentation",
        "title": "From Detector to Archive",
        "body": "Put the steps in order from the detector signal to the archived image.",
        "dialogue": {
          "setting": "Radiography room in the teaching lab",
          "lines": [
            {
              "text": "I get how my phone takes a picture. Here the beam goes through the phantom and an image pops up in seconds. What happens in between?"
            },
            {
              "text": "The detector picks up the signal, the electronics turn it into numbers, and the computer prepares the image you see."
            },
            {
              "text": "Let's follow the signal from the detector to the archive. Where does it turn into numbers?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-01:conceito": {
        "kind": "presentation",
        "title": "The Steps of Digital Imaging",
        "body": "After passing through the body, the x-ray beam reaches the detector at different intensities. In an indirect flat-panel detector, a scintillator converts x-rays to light. A photodiode converts the light to electrical charge. In direct conversion, a semiconductor such as amorphous selenium produces charge from x-rays without a light step. In computed radiography (CR), a phosphor plate holds the signal until a laser reads it. In all three systems, the signal is digitized, corrected, and processed for presentation. The image is then displayed and archived. Acquisition, processing, and display are separate steps.",
        "keyPoints": [
          "Indirect conversion uses light before forming charge. Direct conversion forms charge directly from x-rays.",
          "The signal is digitized, corrected, and processed before it appears on the screen.",
          "Acquisition, processing, and display are separate steps."
        ]
      },
      "interaction:rtg-2026:m05:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M04, you traced the beam through the body. What reaches the detector?",
        "help": "Imagine a shadow. Why would one part of the detector receive less radiation than the area next to it?",
        "feedback": {
          "correct": "Exactly. Each detector location receives a different amount of radiation depending on what the beam passed through. The detector converts that pattern to a signal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M04, you traced the beam through the body. What reaches the detector?",
        "options": {
          "option:rtg-2026:m05:aula-01:i1:a": {
            "label": "An unchanged beam straight from the tube",
            "explanation": "An unchanged beam would produce a uniform signal. Different tissues take different amounts out of the beam."
          },
          "option:rtg-2026:m05:aula-01:i1:b": {
            "label": "A beam that varies in intensity with attenuation",
            "explanation": "Exactly. Each detector location receives a different amount of radiation depending on what the beam passed through. The detector converts that pattern to a signal."
          },
          "option:rtg-2026:m05:aula-01:i1:c": {
            "label": "Only scatter radiation because the primary beam is completely absorbed",
            "explanation": "Some of the primary beam travels through the body and carries the image information. Scatter also reaches the detector and can degrade the image."
          },
          "option:rtg-2026:m05:aula-01:i1:d": {
            "label": "Visible light from within the body during the exposure",
            "explanation": "Visible light can be generated inside some detectors. The body doesn't emit visible light during radiography."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In an indirect flat-panel detector, put the steps in order from incoming x-rays to an image ready to display.",
        "help": "Follow how the signal changes: radiation, light, electrical charge, then numbers.",
        "feedback": {
          "correct": "You followed the signal from x-rays to light to charge to numbers. Correction and processing prepare the image you see.",
          "incorrect": "In an indirect panel, light comes before charge. The system digitizes the charge before it processes the data."
        },
        "prompt": "In an indirect flat-panel detector, put the steps in order from incoming x-rays to an image ready to display.",
        "items": {
          "item:rtg-2026:m05:aula-01:i2:5": "The system corrects and processes the data for presentation",
          "item:rtg-2026:m05:aula-01:i2:4": "The charge is read row by row and digitized",
          "item:rtg-2026:m05:aula-01:i2:3": "The photodiode converts light into electrical charge",
          "item:rtg-2026:m05:aula-01:i2:1": "X-rays pass through the body and reach the scintillator",
          "item:rtg-2026:m05:aula-01:i2:2": "The scintillator converts x-rays into light"
        }
      },
      "interaction:rtg-2026:m05:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each component to its role in image formation.",
        "help": "What goes into each component, and what comes out?",
        "feedback": {
          "correct": "You separated the three paths: indirect with a scintillator and photodiode, direct with amorphous selenium, and CR with a plate that's read by a laser.",
          "incorrect": "Indirect conversion uses light. Direct conversion generates charge from x-rays. In CR, the plate stores the signal for later readout."
        },
        "prompt": "Match each component to its role in image formation.",
        "pairs": {
          "pair:rtg-2026:m05:aula-01:i3:1": {
            "left": "Scintillator, such as cesium iodide",
            "right": "Converts x-rays into light"
          },
          "pair:rtg-2026:m05:aula-01:i3:2": {
            "left": "Photodiode",
            "right": "Converts light into electrical charge"
          },
          "pair:rtg-2026:m05:aula-01:i3:3": {
            "left": "Amorphous selenium",
            "right": "Converts x-rays directly into charge"
          },
          "pair:rtg-2026:m05:aula-01:i3:4": {
            "left": "CR phosphor plate",
            "right": "Stores the signal until a laser reads it"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do before using that cassette in the simulation?",
        "help": "The plate stores the signal until it's read and erased. What happens if you expose it again before erasing it?",
        "feedback": {
          "correct": "Exactly. An unerased plate could leave a residual signal on the new image. Checking it first avoids an exposure that would need to be repeated.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do before using that cassette in the simulation?",
        "context": "In the lab, the class uses a cassette-based CR system. Caio explains that the reusable phosphor plate is erased after readout. Duda finds an unlabeled cassette and can't tell whether the plate was read and erased after the last use.",
        "options": {
          "option:rtg-2026:m05:aula-01:i4:a": {
            "label": "Use it because the reader separates the new and old images automatically",
            "explanation": "The reader can't separate them. A residual signal would be added to the new image. Think about how the plate is prepared for reuse."
          },
          "option:rtg-2026:m05:aula-01:i4:b": {
            "label": "Tell Caio and ask him to check the plate before exposure",
            "explanation": "Exactly. An unerased plate could leave a residual signal on the new image. Checking it first avoids an exposure that would need to be repeated."
          },
          "option:rtg-2026:m05:aula-01:i4:c": {
            "label": "Expose the plate twice so the new signal covers the old one",
            "explanation": "Two exposures on one plate add the signals together and create a double exposure. That wouldn't solve the problem, and it would double the exposure unnecessarily."
          },
          "option:rtg-2026:m05:aula-01:i4:d": {
            "label": "Increase the technique settings to compensate for a possible residual signal",
            "explanation": "Increasing the technique settings raises exposure and leaves the old signal in place. Ask the team to check the plate."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A detector's data sheet says x-rays generate charge in an amorphous selenium layer and a transistor array reads it. Which step of indirect conversion is missing?",
        "help": "Compare the data sheet with the steps for an indirect panel, starting where x-rays arrive.",
        "feedback": {
          "correct": "Exactly. In a direct panel, amorphous selenium turns x-rays into charge without a light step.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A detector's data sheet says x-rays generate charge in an amorphous selenium layer and a transistor array reads it. Which step of indirect conversion is missing?",
        "options": {
          "option:rtg-2026:m05:aula-01:i5:a": {
            "label": "Digitizing the electrical signal",
            "explanation": "Both panel types read and digitize charge. That step is needed to produce a digital image."
          },
          "option:rtg-2026:m05:aula-01:i5:b": {
            "label": "Reading charge with a transistor array",
            "explanation": "Both panels use a transistor array to pass charge from each element to the readout electronics."
          },
          "option:rtg-2026:m05:aula-01:i5:c": {
            "label": "Processing the image for presentation",
            "explanation": "In both detector types, the data are processed after digitization. The difference comes earlier, during conversion."
          },
          "option:rtg-2026:m05:aula-01:i5:d": {
            "label": "Converting x-rays into light",
            "explanation": "Exactly. In a direct panel, amorphous selenium turns x-rays into charge without a light step."
          }
        }
      },
      "step:rtg-2026:m05:aula-01:fecho": {
        "kind": "presentation",
        "title": "Follow the Signal",
        "body": "You can follow the signal through detection, conversion to charge, digitization, correction, processing, display, and archiving. You can also distinguish indirect conversion, direct conversion, and CR by the path the signal takes.",
        "dialogue": {
          "lines": [
            {
              "text": "When an image looks off, ask which step could have caused it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-02": {
      "step:rtg-2026:m05:aula-02:abertura": {
        "kind": "presentation",
        "title": "Pixels, Matrix, and Field of View",
        "body": "Use a simple grid to relate pixel size, matrix size, and field of view.",
        "dialogue": {
          "setting": "Computer workstation in the teaching lab",
          "lines": [
            {
              "text": "I zoomed in on the practice radiograph, and it turned into a bunch of little squares."
            },
            {
              "text": "Each square is a pixel and stores one number. Its size depends on two things. Any guesses?"
            },
            {
              "text": "How big an area the image covers and how many squares fit across it?"
            },
            {
              "text": "Good thought. Let's test it on a grid and see what happens."
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-02:conceito": {
        "kind": "presentation",
        "title": "An Image Is a Grid of Numbers",
        "body": "A digital image is a grid of pixels. Each stores the average signal in that area. The matrix tells you how many pixels there are in each direction. The field of view tells you how much area the image covers. Divide field width by the number of pixels across. A 20 cm field with 1,000 pixels across gives 0.2 mm per pixel. With the field fixed, a larger matrix gives smaller pixels that can show finer detail. Bit depth determines how many values each pixel can store. With n bits, there are 2 to the power of n values. With 8 bits, there are 256 gray levels.",
        "keyPoints": [
          "Pixel size equals field width divided by the number of pixels across it.",
          "A larger matrix with the same field of view gives smaller pixels.",
          "With n bits, each pixel can store 2 to the power of n values."
        ]
      },
      "interaction:rtg-2026:m05:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Convert units to compare pixel sizes as you did in M03. How many micrometers equal 0.2 mm?",
        "help": "One millimeter equals 1,000 micrometers.",
        "feedback": {
          "correct": "Exactly. Multiply 0.2 by 1,000 to get 200 µm. That's the scale of the radiographic pixels used in this lesson.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Convert units to compare pixel sizes as you did in M03. How many micrometers equal 0.2 mm?",
        "options": {
          "option:rtg-2026:m05:aula-02:i1:a": {
            "label": "2 µm",
            "explanation": "That multiplies by 10. A millimeter contains 1,000 micrometers. Try again using that factor."
          },
          "option:rtg-2026:m05:aula-02:i1:b": {
            "label": "20 µm",
            "explanation": "That uses a factor of 100. There are 1,000 micrometers in a millimeter."
          },
          "option:rtg-2026:m05:aula-02:i1:c": {
            "label": "200 µm",
            "explanation": "Exactly. Multiply 0.2 by 1,000 to get 200 µm. That's the scale of the radiographic pixels used in this lesson."
          },
          "option:rtg-2026:m05:aula-02:i1:d": {
            "label": "2,000 µm",
            "explanation": "That equals 2 mm, ten times the value in the question. Check where the decimal point goes."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: An image covers 20 cm with 1,000 pixels across. What happens to pixel size if the field stays 20 cm and the matrix increases to 2,000 pixels across?",
        "help": "Divide the field width by the new number of pixels and compare your answer with the original.",
        "feedback": {
          "correct": "Exactly. Twice as many pixels across the same width makes each pixel half as wide.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "An image covers 20 cm with 1,000 pixels across. What happens to pixel size if the field stays 20 cm and the matrix increases to 2,000 pixels across?",
        "options": {
          "option:rtg-2026:m05:aula-02:i2:a": {
            "label": "It halves, from 0.2 mm to 0.1 mm",
            "explanation": "Exactly. Twice as many pixels across the same width makes each pixel half as wide."
          },
          "option:rtg-2026:m05:aula-02:i2:b": {
            "label": "It doubles, from 0.2 mm to 0.4 mm",
            "explanation": "The pixel would double in size if the matrix dropped to 500 pixels. Here the matrix increases, so the same width is split into more pieces."
          },
          "option:rtg-2026:m05:aula-02:i2:c": {
            "label": "It stays the same because the field hasn't changed",
            "explanation": "Pixel size depends on both values. More pixels across the same field means each pixel covers less."
          },
          "option:rtg-2026:m05:aula-02:i2:d": {
            "label": "It drops to one-fourth, from 0.2 mm to 0.05 mm",
            "explanation": "The area drops to one-fourth. The question asks for the width of each pixel, which drops by half."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each setup to its pixel size in this simplified square grid.",
        "help": "Convert the field width to millimeters before dividing it by the number of pixels across.",
        "feedback": {
          "correct": "You used the same calculation in all four cases. Divide field width by the number of pixels across. Changing either one changes pixel size.",
          "incorrect": "Use millimeters for each field width. Divide 200 mm or 300 mm by the number of pixels across."
        },
        "prompt": "Match each setup to its pixel size in this simplified square grid.",
        "pairs": {
          "pair:rtg-2026:m05:aula-02:i3:1": {
            "left": "20 cm field, 500 × 500 matrix",
            "right": "0.4 mm per pixel"
          },
          "pair:rtg-2026:m05:aula-02:i3:2": {
            "left": "20 cm field, 1,000 × 1,000 matrix",
            "right": "0.2 mm per pixel"
          },
          "pair:rtg-2026:m05:aula-02:i3:3": {
            "left": "20 cm field, 2,000 × 2,000 matrix",
            "right": "0.1 mm per pixel"
          },
          "pair:rtg-2026:m05:aula-02:i3:4": {
            "left": "30 cm field, 1,000 × 1,000 matrix",
            "right": "0.3 mm per pixel"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the grids from smallest to largest pixel size. All cover the same 20 cm field.",
        "help": "Think about what happens when you divide the same width into more or fewer parts.",
        "feedback": {
          "correct": "Exactly. With the field fixed, the largest matrix has the smallest pixels. The sizes are 0.1 mm, 0.2 mm, 0.4 mm, and 0.8 mm.",
          "incorrect": "Divide the same field into more pixels and each pixel gets smaller."
        },
        "prompt": "Order the grids from smallest to largest pixel size. All cover the same 20 cm field.",
        "items": {
          "item:rtg-2026:m05:aula-02:i4:4": "250 × 250 matrix",
          "item:rtg-2026:m05:aula-02:i4:1": "2,000 × 2,000 matrix",
          "item:rtg-2026:m05:aula-02:i4:2": "1,000 × 1,000 matrix",
          "item:rtg-2026:m05:aula-02:i4:3": "500 × 500 matrix"
        }
      },
      "interaction:rtg-2026:m05:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which statement is supported by the data sheet?",
        "help": "Image size and pixel size tell you different things. Which one limits the smallest detail that can be recorded?",
        "feedback": {
          "correct": "Exactly. Smaller pixels sample the object in finer steps, so A can record smaller details.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which statement is supported by the data sheet?",
        "context": "Caio shows two images of the same test object, described on a lab data sheet. Image A uses a small image receptor and has 0.1 mm pixels. Image B uses a large receptor and has 0.18 mm pixels. Duda thinks the larger image has better resolution.",
        "options": {
          "option:rtg-2026:m05:aula-02:i5:a": {
            "label": "Image B shows finer details because it covers more area",
            "explanation": "Covering more area doesn't improve detail. Each pixel in B represents a larger piece of the object."
          },
          "option:rtg-2026:m05:aula-02:i5:b": {
            "label": "Both show the same detail because the object is the same",
            "explanation": "The object is the same, but the sampling differs. Pixel size affects which details can be recorded."
          },
          "option:rtg-2026:m05:aula-02:i5:c": {
            "label": "A can show finer detail because its pixels are smaller",
            "explanation": "Exactly. Smaller pixels sample the object in finer steps, so A can record smaller details."
          },
          "option:rtg-2026:m05:aula-02:i5:d": {
            "label": "You can't compare without knowing the exposure technique",
            "explanation": "Technique settings affect things like noise. Here the question is about the sampling limit, which depends on the pixel sizes on the sheet."
          }
        }
      },
      "step:rtg-2026:m05:aula-02:fecho": {
        "kind": "presentation",
        "title": "Calculate Pixel Size and Bit Depth",
        "body": "You can calculate pixel size from the field of view and matrix, predict what happens when either changes, and find how many values can be stored with a given bit depth.",
        "dialogue": {
          "lines": [
            {
              "text": "Smaller pixels show finer detail. The next lesson looks at how that fits into overall image quality."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-03": {
      "step:rtg-2026:m05:aula-03:abertura": {
        "kind": "presentation",
        "title": "Contrast, Noise, and Resolution",
        "body": "Use image descriptions to tell whether two images differ in contrast, noise, or sharpness.",
        "dialogue": {
          "setting": "Image review room in the teaching lab",
          "lines": [
            {
              "text": "Three images of the same phantom: one's washed out, one's grainy, and one's blurry. Would you call them all bad images?"
            },
            {
              "text": "I'd call all three bad. How can I be more specific?"
            },
            {
              "text": "Each word points to a different problem. What would you look for in each image?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-03:conceito": {
        "kind": "presentation",
        "title": "Three Ways to Describe Image Quality",
        "body": "Contrast is the brightness difference between a structure and its surroundings. More contrast makes the structure stand out. Noise is random variation that makes the image look grainy. It increases when fewer photons reach the detector and can hide low-contrast structures. Spatial resolution is the ability to show fine details separately. Motion blur and large pixels can reduce sharpness. Contrast, noise, and resolution can vary independently. An image can be sharp and grainy or smooth and blurry. Describe what you see before looking for the cause.",
        "keyPoints": [
          "Contrast is the brightness difference between a structure and the background.",
          "Noise looks like random grain and increases when fewer photons reach the detector.",
          "With good spatial resolution, fine details appear separate. Blur reduces sharpness."
        ]
      },
      "interaction:rtg-2026:m05:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Last lesson, what happened to the finest detail the grid could show when pixels got bigger?",
        "help": "Remember the two data sheets: 0.1 mm pixels and 0.18 mm pixels.",
        "feedback": {
          "correct": "Exactly. With larger pixels, two nearby details can fall within one pixel and blend together.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Last lesson, what happened to the finest detail the grid could show when pixels got bigger?",
        "options": {
          "option:rtg-2026:m05:aula-03:i1:a": {
            "label": "It improved because each pixel picked up more signal",
            "explanation": "More signal per pixel doesn't give you finer detail. Larger pixels sample the object in bigger steps."
          },
          "option:rtg-2026:m05:aula-03:i1:b": {
            "label": "It stayed the same because only the monitor affects detail",
            "explanation": "The monitor displays the sampled image. It can't recover detail the grid didn't record."
          },
          "option:rtg-2026:m05:aula-03:i1:c": {
            "label": "Contrast increased and the details stood out more",
            "explanation": "Pixel size and contrast are different properties. Think back to images A and B from the last lesson."
          },
          "option:rtg-2026:m05:aula-03:i1:d": {
            "label": "It got worse because very fine details merged",
            "explanation": "Exactly. With larger pixels, two nearby details can fall within one pixel and blend together."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two images of the same phantom use the same tube voltage. The second uses half the tube current-time product (mAs). In this lab model, what do you expect in the second image?",
        "help": "The mAs controls the number of photons. Which property depends on how many reach the detector?",
        "feedback": {
          "correct": "Exactly. With half as many photons, random variation is more noticeable and the image looks grainier. Brightness may stay the same.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two images of the same phantom use the same tube voltage. The second uses half the tube current-time product (mAs). In this lab model, what do you expect in the second image?",
        "options": {
          "option:rtg-2026:m05:aula-03:i2:a": {
            "label": "A lighter image, as with film",
            "explanation": "With film, lower exposure did make the image lighter. A digital system rescales the signal, so the images may look about the same brightness."
          },
          "option:rtg-2026:m05:aula-03:i2:b": {
            "label": "More grain because fewer photons reached the detector",
            "explanation": "Exactly. With half as many photons, random variation is more noticeable and the image looks grainier. Brightness may stay the same."
          },
          "option:rtg-2026:m05:aula-03:i2:c": {
            "label": "Blurrier edges because the exposure time changed",
            "explanation": "Blur can come from motion or sampling. With a stationary phantom, reducing mAs doesn't smear the edges."
          },
          "option:rtg-2026:m05:aula-03:i2:d": {
            "label": "More contrast because there's less scatter radiation",
            "explanation": "Reducing mAs lowers both primary and scatter radiation proportionally. It changes the photon count and with it the noise."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each image description to the aspect of image quality involved.",
        "help": "Check whether each description is about differences in shade, texture, or fine detail.",
        "feedback": {
          "correct": "You matched tone differences to contrast, grain to noise, and merged details to spatial resolution.",
          "incorrect": "Does the structure stand out? Is the background smooth or grainy? Are nearby details distinct?"
        },
        "prompt": "Match each image description to the aspect of image quality involved.",
        "pairs": {
          "pair:rtg-2026:m05:aula-03:i3:1": {
            "left": "Nodule almost the same shade as the background",
            "right": "Low contrast"
          },
          "pair:rtg-2026:m05:aula-03:i3:2": {
            "left": "Nodule much darker than the background",
            "right": "High contrast"
          },
          "pair:rtg-2026:m05:aula-03:i3:3": {
            "left": "Grainy appearance across the image",
            "right": "High noise"
          },
          "pair:rtg-2026:m05:aula-03:i3:4": {
            "left": "Nearby fine lines appear to merge",
            "right": "Low spatial resolution"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What change in image quality distinguishes the second image?",
        "help": "Compare shades, texture, and edges separately. Where do you see the difference?",
        "feedback": {
          "correct": "Exactly. Edges that smear in one direction suggest a loss of sharpness, often from motion during the exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What change in image quality distinguishes the second image?",
        "context": "Two images show the same chest phantom. Image 1 has sharp rib edges and a smooth texture. Image 2 has the same smooth texture, but the rib edges smear horizontally. Their overall brightness looks similar.",
        "options": {
          "option:rtg-2026:m05:aula-03:i4:a": {
            "label": "Noise, because the texture changed",
            "explanation": "Both backgrounds are smooth. Look at the edges instead."
          },
          "option:rtg-2026:m05:aula-03:i4:b": {
            "label": "Contrast, because the overall brightness changed",
            "explanation": "The descriptions give similar overall brightness. The edges differ in how well defined they are."
          },
          "option:rtg-2026:m05:aula-03:i4:c": {
            "label": "Sharpness, because the edges blur in one direction",
            "explanation": "Exactly. Edges that smear in one direction suggest a loss of sharpness, often from motion during the exposure."
          },
          "option:rtg-2026:m05:aula-03:i4:d": {
            "label": "Bit depth, because there are fewer shades of gray",
            "explanation": "There's no evidence of fewer gray levels. The smear along the edges tells you about sharpness."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What best explains why the disk is hard to see in image B?",
        "help": "Start with what's different between A and B in the description.",
        "feedback": {
          "correct": "Exactly. The disk's contrast is unchanged, but the background varies as much as the disk stands out. Noise and contrast both affect detectability.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What best explains why the disk is hard to see in image B?",
        "context": "Duda compares two images of a test object with a low-contrast disk. In A, the disk is visible on a smooth background. In B, the disk differs from the background by the same amount, but the background is so grainy she can't find it.",
        "options": {
          "option:rtg-2026:m05:aula-03:i5:a": {
            "label": "Noise hides a low-contrast structure",
            "explanation": "Exactly. The disk's contrast is unchanged, but the background varies as much as the disk stands out. Noise and contrast both affect detectability."
          },
          "option:rtg-2026:m05:aula-03:i5:b": {
            "label": "Image B has lower spatial resolution",
            "explanation": "The case says nothing about edges or details merging. Look at the background texture."
          },
          "option:rtg-2026:m05:aula-03:i5:c": {
            "label": "The disk has lower contrast in B than in A",
            "explanation": "The difference in brightness is the same in both. Check what changed in the background."
          },
          "option:rtg-2026:m05:aula-03:i5:d": {
            "label": "Image B has a larger field of view",
            "explanation": "There's no change in the field of view. Which background property is different?"
          }
        }
      },
      "step:rtg-2026:m05:aula-03:fecho": {
        "kind": "presentation",
        "title": "Name the Difference",
        "body": "You can describe how two images differ in contrast, noise, or sharpness. Any one of these properties can change on its own.",
        "dialogue": {
          "lines": [
            {
              "text": "“Bad image” leaves us guessing. “Grainy with sharp edges” tells us where to look."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-04": {
      "step:rtg-2026:m05:aula-04:abertura": {
        "kind": "presentation",
        "title": "Processing and Presentation",
        "body": "Tell which information comes from the detector and which changes are display adjustments.",
        "dialogue": {
          "setting": "Viewing workstation in the teaching lab",
          "lines": [
            {
              "text": "I moved the mouse and the whole image got darker. Did I ruin the practice exam?"
            },
            {
              "text": "You're fine. You adjusted the display window. Let's see what actually changed."
            },
            {
              "text": "There's the data, and there's how it looks. Which one do you think the mouse can change?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-04:conceito": {
        "kind": "presentation",
        "title": "Image Data and What You See",
        "body": "After detector corrections, the image is still “for processing.” Processing can adjust contrast, enhance edges, and reduce noise for the selected anatomical region. This produces an image “for presentation.” On the display, a lookup table maps pixel values to brightness. Window level sets the pixel value shown as midgray. Window width sets the range displayed. A narrower window increases contrast on the screen. Windowing leaves the stored values intact. Where the detector saturated, pixels all reached the maximum value. No display setting can recover information the detector didn't capture.",
        "keyPoints": [
          "Acquired data and displayed appearance are separate.",
          "Window level changes brightness. Window width changes display contrast.",
          "Windowing cannot restore detail lost to saturation."
        ]
      },
      "interaction:rtg-2026:m05:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the sequence from M05.01, which step comes after detector corrections and before display?",
        "help": "Think through the order: digitization, correction, then what before display?",
        "feedback": {
          "correct": "Exactly. The corrected data is processed before the image appears on screen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the sequence from M05.01, which step comes after detector corrections and before display?",
        "options": {
          "option:rtg-2026:m05:aula-04:i1:a": {
            "label": "Converting x-rays to light",
            "explanation": "That conversion happens early in an indirect detector, before the signal becomes numbers."
          },
          "option:rtg-2026:m05:aula-04:i1:b": {
            "label": "Processing for presentation",
            "explanation": "Exactly. The corrected data is processed before the image appears on screen."
          },
          "option:rtg-2026:m05:aula-04:i1:c": {
            "label": "Reading charge from the panel",
            "explanation": "Charge readout comes before digitization and correction. Think back to the sequence from the first lesson."
          },
          "option:rtg-2026:m05:aula-04:i1:d": {
            "label": "Archiving the image",
            "explanation": "Archiving comes at the end. Which step prepares the corrected data for display?"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At the workstation you narrow the window width and leave the level fixed. What do you expect to see?",
        "help": "Window width determines the range of pixel values spread between black and white on screen.",
        "feedback": {
          "correct": "Exactly. A smaller range fills the same brightness scale, so nearby values are easier to tell apart.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At the workstation you narrow the window width and leave the level fixed. What do you expect to see?",
        "options": {
          "option:rtg-2026:m05:aula-04:i2:a": {
            "label": "A brighter image with the same contrast",
            "explanation": "Changing window level can brighten or darken the image. Width controls the range of values displayed."
          },
          "option:rtg-2026:m05:aula-04:i2:b": {
            "label": "Less grain because the noise is filtered out",
            "explanation": "Windowing remaps gray levels. A narrow window can make the noise more visible."
          },
          "option:rtg-2026:m05:aula-04:i2:c": {
            "label": "More contrast between close values in the range",
            "explanation": "Exactly. A smaller range fills the same brightness scale, so nearby values are easier to tell apart."
          },
          "option:rtg-2026:m05:aula-04:i2:d": {
            "label": "Finer detail because the pixels get smaller",
            "explanation": "Field size and matrix set pixel size at acquisition. A window adjustment leaves the grid intact."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each action to what it changes.",
        "help": "Does this require another exposure or happen at the workstation?",
        "feedback": {
          "correct": "You separated three stages. Windowing changes display, enhancement changes processing, and a new exposure changes what the detector acquires.",
          "incorrect": "For each action, check whether it affects display, processing, or acquisition. Which one requires another exposure?"
        },
        "prompt": "Match each action to what it changes.",
        "pairs": {
          "pair:rtg-2026:m05:aula-04:i3:1": {
            "left": "Increase the window level",
            "right": "The image looks darker on screen"
          },
          "pair:rtg-2026:m05:aula-04:i3:2": {
            "left": "Narrow the window width",
            "right": "Display contrast increases"
          },
          "pair:rtg-2026:m05:aula-04:i3:3": {
            "left": "Apply edge enhancement",
            "right": "Edges and fine details stand out more"
          },
          "pair:rtg-2026:m05:aula-04:i3:4": {
            "left": "Repeat the exposure with different technique settings",
            "right": "The data captured by the detector changes"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do now?",
        "help": "Where is that detail missing, in the display settings or in the data? Who decides whether to repeat?",
        "feedback": {
          "correct": "Exactly. An area where no window setting reveals detail suggests saturation. Describe what you see and let the team decide what to do.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do now?",
        "context": "In a simulated chest image, a strip of the lung is uniformly black. Duda tries several window settings, but nothing appears. One classmate suggests an immediate repeat. Another wants to keep filtering the image until something shows up.",
        "options": {
          "option:rtg-2026:m05:aula-04:i4:a": {
            "label": "Repeat at lower technique settings without asking",
            "explanation": "A repeat means another exposure. Describe what you found and contact your supervisor so the team can decide."
          },
          "option:rtg-2026:m05:aula-04:i4:b": {
            "label": "Keep applying filters until something shows up",
            "explanation": "There is no detail to recover if the detector saturated. Filtering can make it look like a structure is present when it wasn't captured."
          },
          "option:rtg-2026:m05:aula-04:i4:c": {
            "label": "Send the image as it is without documenting the finding",
            "explanation": "Describe the area where information appears to be missing so the team knows what the image can and cannot show."
          },
          "option:rtg-2026:m05:aula-04:i4:d": {
            "label": "Pause, describe the area, and call her supervisor",
            "explanation": "Exactly. An area where no window setting reveals detail suggests saturation. Describe what you see and let the team decide what to do."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What changed between the two versions?",
        "help": "The scenario tells you what stayed the same and what was switched. At which stage did the change happen?",
        "feedback": {
          "correct": "Exactly. Processing is set for the anatomical region. Using a different protocol changes the appearance while the acquired data stays the same.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What changed between the two versions?",
        "context": "Caio processes one acquisition of a hand phantom with two protocols. First he selects “Hand,” then deliberately selects “Chest.” The bones stand out less in the second version. There was only one exposure.",
        "options": {
          "option:rtg-2026:m05:aula-04:i5:a": {
            "label": "The amount of radiation reaching the detector",
            "explanation": "Both versions came from the same acquisition and the same exposure."
          },
          "option:rtg-2026:m05:aula-04:i5:b": {
            "label": "The processing applied to the same data",
            "explanation": "Exactly. Processing is set for the anatomical region. Using a different protocol changes the appearance while the acquired data stays the same."
          },
          "option:rtg-2026:m05:aula-04:i5:c": {
            "label": "The detector's pixel size",
            "explanation": "Pixel size comes from acquisition and is the same in both versions. Think about what Caio changed."
          },
          "option:rtg-2026:m05:aula-04:i5:d": {
            "label": "The position of the hand on the detector",
            "explanation": "There was only one exposure, with the hand in one position. The difference came later."
          }
        }
      },
      "step:rtg-2026:m05:aula-04:fecho": {
        "kind": "presentation",
        "title": "Know What Windowing Changes",
        "body": "You can tell whether a change affects the acquired data or the display, predict the effect of window level and width, and recognize when no adjustment can recover missing information.",
        "dialogue": {
          "lines": [
            {
              "text": "If the image looks light or dark, ask whether you're seeing the data or what the window does to it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-05": {
      "step:rtg-2026:m05:aula-05:abertura": {
        "kind": "presentation",
        "title": "DICOM, PACS, and Traceability",
        "body": "In a simulated study, identify the patient and series and trace where the image file went.",
        "dialogue": {
          "setting": "Simulated imaging department reception",
          "lines": [
            {
              "text": "I had a hand x-ray yesterday. How will my doctor see it if no one gave me a film?",
              "name": "Ms. Marta"
            },
            {
              "text": "It stays in the imaging system, Ms. Marta. I'll check with the team on how your doctor can get it."
            },
            {
              "text": "Good. What has to be accurate from the start so we can find the right image in that system?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-05:conceito": {
        "kind": "presentation",
        "title": "How Images Are Identified and Stored",
        "body": "DICOM is the international standard for medical images and their associated information. A DICOM file contains image data and a header with the patient name and ID, date, modality, and acquisition settings. The hierarchy is patient, study, series, and image. A study groups series, and a series groups images from the same equipment and modality. Studies, series, and images have unique identifiers. PACS, the picture archiving and communication system, stores and distributes the images. A modality worklist passes order data from the information system to the equipment without manual reentry.",
        "keyPoints": [
          "The hierarchy is patient, study, series, and image.",
          "The DICOM header holds patient identification and acquisition data.",
          "PACS stores and distributes images. The worklist passes along order data without reentry."
        ]
      },
      "interaction:rtg-2026:m05:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M02, you checked laterality and side markers. Why does placing the side marker during digital image acquisition still matter?",
        "help": "The marker goes into place before the exposure. What could happen to the image afterward without an obvious clue?",
        "feedback": {
          "correct": "Exactly. Exposing a CR cassette backward can reverse right and left. The marker placed at acquisition stays with the image as a reference.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M02, you checked laterality and side markers. Why does placing the side marker during digital image acquisition still matter?",
        "options": {
          "option:rtg-2026:m05:aula-05:i1:a": {
            "label": "Right and left can be reversed without anyone noticing",
            "explanation": "Exactly. Exposing a CR cassette backward can reverse right and left. The marker placed at acquisition stays with the image as a reference."
          },
          "option:rtg-2026:m05:aula-05:i1:b": {
            "label": "It increases contrast in the area being imaged",
            "explanation": "The side marker records laterality at acquisition. Contrast is a separate image property."
          },
          "option:rtg-2026:m05:aula-05:i1:c": {
            "label": "Files can't be saved without a side marker",
            "explanation": "The system can still save the file. The risk is losing the reference for laterality."
          },
          "option:rtg-2026:m05:aula-05:i1:d": {
            "label": "It reduces noise around the edges",
            "explanation": "Noise depends on how many photons reach the detector. Think about what a side marker records."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the DICOM levels in order from broadest to most specific.",
        "help": "Start with who can have several exams and end with what stores the pixels.",
        "feedback": {
          "correct": "Exactly. A patient can have several studies. Each study has series, and each series contains images.",
          "incorrect": "Think about what contains what. A series is part of a study, and a study belongs to a patient."
        },
        "prompt": "Put the DICOM levels in order from broadest to most specific.",
        "items": {
          "item:rtg-2026:m05:aula-05:i2:2": "Study",
          "item:rtg-2026:m05:aula-05:i2:3": "Series",
          "item:rtg-2026:m05:aula-05:i2:4": "Image",
          "item:rtg-2026:m05:aula-05:i2:1": "Patient"
        }
      },
      "interaction:rtg-2026:m05:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each header field to the level it identifies.",
        "help": "Does each piece of data belong to a person, the full exam, a set of images, or one image?",
        "feedback": {
          "correct": "You matched each piece of information to its level. That structure lets you find one specific image among thousands.",
          "incorrect": "Think about the hierarchy. The exam order is tied to the study. Modality is associated with the series. Each image has its own identifier."
        },
        "prompt": "Match each header field to the level it identifies.",
        "pairs": {
          "pair:rtg-2026:m05:aula-05:i3:1": {
            "left": "Patient name and ID",
            "right": "Patient"
          },
          "pair:rtg-2026:m05:aula-05:i3:2": {
            "left": "Accession number, which identifies the exam order",
            "right": "Study"
          },
          "pair:rtg-2026:m05:aula-05:i3:3": {
            "left": "Modality and series number",
            "right": "Series"
          },
          "pair:rtg-2026:m05:aula-05:i3:4": {
            "left": "Unique instance identifier",
            "right": "Image"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do?",
        "help": "The image inherits the patient information selected in the worklist. What happens if it belongs to someone else?",
        "feedback": {
          "correct": "Exactly. A different name and date of birth suggest the wrong record. Duda should pause and call the team before any exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do?",
        "context": "Duda selects “Marta S. Lima” in the modality worklist. The simulated patient's wristband says “Marta S. Lins” and shows a different date of birth. No exposure has been made. A classmate suggests editing the name afterward.",
        "options": {
          "option:rtg-2026:m05:aula-05:i4:a": {
            "label": "Take the image and edit the header later",
            "explanation": "The image would be linked to another person. Editing the record on her own is outside Duda's role. Resolve the discrepancy before exposing."
          },
          "option:rtg-2026:m05:aula-05:i4:b": {
            "label": "Pause and report the mismatch to the team",
            "explanation": "Exactly. A different name and date of birth suggest the wrong record. Duda should pause and call the team before any exposure."
          },
          "option:rtg-2026:m05:aula-05:i4:c": {
            "label": "Create a new record herself and carry on with the exam",
            "explanation": "Creating a record on her own can duplicate or mix up patient records. Using the worklist avoids manual entry."
          },
          "option:rtg-2026:m05:aula-05:i4:d": {
            "label": "Pick the closest name on the list and continue",
            "explanation": "Similar names don't confirm identity. With two identifiers that disagree, continuing could mean imaging the wrong patient."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Before considering any repeat, how should you trace the file?",
        "help": "The file was sent. Which details would help you find it?",
        "feedback": {
          "correct": "Exactly. Search by name, date, modality, and identifier before considering another exposure. If you can't find the image, tell the team what you found.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Before considering any repeat, how should you trace the file?",
        "context": "Days after a simulation, a mannequin wrist image is missing from the workstation. A classmate suggests a repeat exposure. Caio remembers that the image was sent to PACS that day.",
        "options": {
          "option:rtg-2026:m05:aula-05:i5:a": {
            "label": "Repeat the exposure because it's faster than searching",
            "explanation": "That means exposing again when the only problem may be finding the file. Look for the existing file first."
          },
          "option:rtg-2026:m05:aula-05:i5:b": {
            "label": "Reprocess another image of the same mannequin",
            "explanation": "Another image can't replace the one that's missing. Trace the file that was sent."
          },
          "option:rtg-2026:m05:aula-05:i5:c": {
            "label": "Search PACS by name, date, and identifier",
            "explanation": "Exactly. Search by name, date, modality, and identifier before considering another exposure. If you can't find the image, tell the team what you found."
          },
          "option:rtg-2026:m05:aula-05:i5:d": {
            "label": "Delete older studies to free up space",
            "explanation": "Deleting studies could destroy records and won't help locate the image. Follow the file's path."
          }
        }
      },
      "step:rtg-2026:m05:aula-05:fecho": {
        "kind": "presentation",
        "title": "Trace the Right Image",
        "body": "You can follow the hierarchy from patient to image, read what's in a DICOM header, and trace the file from equipment to PACS. If patient identifiers don't match, pause and contact the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Even a good image becomes a problem if it's linked to the wrong patient. Verify identity before you expose."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-06": {
      "step:rtg-2026:m05:aula-06:abertura": {
        "kind": "presentation",
        "title": "Find the Source of an Image Problem",
        "body": "Use a clue to identify the likely stage of an image problem without inferring dose from how the image looks.",
        "dialogue": {
          "setting": "Teaching lab image review",
          "lines": [
            {
              "text": "Time to play detective. Four practice images have problems. We're not looking for someone to blame. We're finding the stage where each problem appeared."
            },
            {
              "text": "This one looks light. Does that mean it got less radiation?"
            },
            {
              "text": "Maybe with film. In digital imaging, what can the brightness on the screen actually tell you about exposure?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-06:conceito": {
        "kind": "presentation",
        "title": "Let the Clue Point to the Stage",
        "body": "Grain suggests a weak detector signal. A straight line suggests a readout or detector issue. Regular bands suggest interference between the grid and pixel sampling. Unusual contrast suggests processing. If windowing fixes brightness, look to display. Incorrect patient data points to identification. Brightness cannot measure exposure. The system rescales the signal, so an overexposed image can look good. The exposure index estimates detector exposure from a region of the image. It does not measure patient dose. A poorly selected region or incorrect body part can skew the index. When in doubt, describe what you see and call the team.",
        "keyPoints": [
          "Describe the clue before naming the stage.",
          "You can't infer exposure or dose from display brightness.",
          "The exposure index describes detector exposure."
        ]
      },
      "interaction:rtg-2026:m05:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Recall the first lesson. Put the steps in order from the beam to the archive.",
        "help": "The signal becomes numbers before it can be processed. Processing prepares it for display.",
        "feedback": {
          "correct": "Use this sequence as your map. Each problem in this lesson can be traced to a stage in the process.",
          "incorrect": "Trace the signal from detection through conversion to numbers, correction, processing, display, and archiving."
        },
        "prompt": "Recall the first lesson. Put the steps in order from the beam to the archive.",
        "items": {
          "item:rtg-2026:m05:aula-06:i1:1": "Signal detection and conversion",
          "item:rtg-2026:m05:aula-06:i1:2": "Digitization and corrections",
          "item:rtg-2026:m05:aula-06:i1:3": "Processing for presentation",
          "item:rtg-2026:m05:aula-06:i1:5": "Archiving in PACS",
          "item:rtg-2026:m05:aula-06:i1:4": "On-screen display"
        }
      },
      "interaction:rtg-2026:m05:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each clue to the stage where the problem probably began.",
        "help": "Could the clue have started in the signal, the reader, the display, or the patient record?",
        "feedback": {
          "correct": "You linked each clue to a likely stage. Describe what you see first, then trace where it came from.",
          "incorrect": "Does the clue concern signal strength, readout, display, or patient records?"
        },
        "prompt": "Match each clue to the stage where the problem probably began.",
        "pairs": {
          "pair:rtg-2026:m05:aula-06:i2:1": {
            "left": "Graininess across the whole image",
            "right": "Acquisition: weak detector signal"
          },
          "pair:rtg-2026:m05:aula-06:i2:2": {
            "left": "A straight bright line across the image",
            "right": "Plate readout or detector"
          },
          "pair:rtg-2026:m05:aula-06:i2:3": {
            "left": "A dark image that windowing fixes",
            "right": "Display"
          },
          "pair:rtg-2026:m05:aula-06:i2:4": {
            "left": "An image filed under a different patient",
            "right": "Identification and archiving"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which stage is the most likely source of the problem?",
        "help": "The pattern doesn't follow the phantom's anatomy. What else in this setup has a regular structure?",
        "feedback": {
          "correct": "Exactly. Sampling the regularly spaced strips of a stationary grid can produce a moire interference pattern across the image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which stage is the most likely source of the problem?",
        "context": "A lateral CR image of a skull phantom was made with a stationary grid. Regular wavy bands cover the image and don't follow the anatomy. Grain looks normal, edges are sharp, and the patient information is correct.",
        "options": {
          "option:rtg-2026:m05:aula-06:i3:a": {
            "label": "Display: the window is too narrow",
            "explanation": "A narrow window changes how gray levels appear. It doesn't produce a regular pattern over the whole image."
          },
          "option:rtg-2026:m05:aula-06:i3:b": {
            "label": "Identification: the study was saved to the wrong series",
            "explanation": "The identification is correct in this example. The clue is in the image itself."
          },
          "option:rtg-2026:m05:aula-06:i3:c": {
            "label": "Motion: the phantom shifted during the exposure",
            "explanation": "Motion blurs edges, which are sharp here. A repeating pattern suggests something else."
          },
          "option:rtg-2026:m05:aula-06:i3:d": {
            "label": "Sampling: the grid interfered with pixel sampling",
            "explanation": "Exactly. Sampling the regularly spaced strips of a stationary grid can produce a moire interference pattern across the image."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do before the next image?",
        "help": "What tells you about detector exposure, the image's appearance or the exposure index?",
        "feedback": {
          "correct": "Exactly. The above-target index is a clue she couldn't get from looking at the image. Reporting it gives the team a chance to review the technique.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do before the next image?",
        "context": "Three images of the abdominal phantom look smooth. In this system, the exposure index rises as more radiation reaches the detector. Duda notices that all three readings are well above the exam target. A classmate says, “They look great. Keep the same settings.”",
        "options": {
          "option:rtg-2026:m05:aula-06:i4:a": {
            "label": "Keep the same technique settings because the images look good",
            "explanation": "An overexposed image can still look good. Judging by appearance alone can let exposure rise unnoticed."
          },
          "option:rtg-2026:m05:aula-06:i4:b": {
            "label": "Lower the technique settings on her own until the image is grainy",
            "explanation": "Making the image grainy creates another problem. The decision belongs to the team. Bring the readings to your supervisor."
          },
          "option:rtg-2026:m05:aula-06:i4:c": {
            "label": "Record the values and alert her supervisor before continuing",
            "explanation": "Exactly. The above-target index is a clue she couldn't get from looking at the image. Reporting it gives the team a chance to review the technique."
          },
          "option:rtg-2026:m05:aula-06:i4:d": {
            "label": "Adjust the window so the image looks less exposed",
            "explanation": "Windowing changes the display. It leaves detector exposure and the index unchanged."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which possibility fits what you learned before drawing any conclusion about dose?",
        "help": "The system calculates the index by analyzing the image. What's different in this image compared with the others?",
        "feedback": {
          "correct": "Exactly. The index depends on which region the system analyzes. A metal implant can interfere with that step. Describe the discrepancy and bring it to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which possibility fits what you learned before drawing any conclusion about dose?",
        "context": "A knee phantom contains a metal implant. The image looks good, but its exposure index differs considerably from images made with the same technique on the same phantom without the implant.",
        "options": {
          "option:rtg-2026:m05:aula-06:i5:a": {
            "label": "The system misidentified the relevant image region",
            "explanation": "Exactly. The index depends on which region the system analyzes. A metal implant can interfere with that step. Describe the discrepancy and bring it to the team."
          },
          "option:rtg-2026:m05:aula-06:i5:b": {
            "label": "The metal implant increased dose throughout the phantom",
            "explanation": "The index concerns the detector. With the technique unchanged, it doesn't support that conclusion about dose to the phantom."
          },
          "option:rtg-2026:m05:aula-06:i5:c": {
            "label": "The workstation monitor is set to the wrong brightness",
            "explanation": "The exposure index comes from acquired data. Monitor brightness does not enter into the calculation."
          },
          "option:rtg-2026:m05:aula-06:i5:d": {
            "label": "PACS changed the values when it archived the image",
            "explanation": "PACS archives the data it receives. The acquisition system calculates the index before sending the image."
          }
        }
      },
      "step:rtg-2026:m05:aula-06:fecho": {
        "kind": "presentation",
        "title": "Describe, Trace, and Report",
        "body": "You can describe a clue and identify whether it points to acquisition, readout, processing, display, or identification. Use the record to assess exposure. If the index is off target or you're unsure, document it and call the team.",
        "dialogue": {
          "lines": [
            {
              "text": "The image can look great with the wrong settings. Check the exposure record."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m05:aula-01:c1": {
      "prompt": "In an indirect detector, what does the photodiode receive and what does it produce?",
      "options": {
        "option:rtg-2026:m05:aula-01:c1:a": "Receives light and produces electrical charge",
        "option:rtg-2026:m05:aula-01:c1:b": "Receives x-rays and produces visible light",
        "option:rtg-2026:m05:aula-01:c1:c": "Receives electrical charge and produces digital values",
        "option:rtg-2026:m05:aula-01:c1:d": "Receives digital values and produces shades of gray"
      },
      "feedback": {
        "correct": "Exactly. The photodiode converts light from the scintillator into charge. The charge is then read and digitized.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-01:c2": {
      "prompt": "At what point does the detector signal become a set of numbers?",
      "options": {
        "option:rtg-2026:m05:aula-01:c2:a": "When the beam passes through the patient",
        "option:rtg-2026:m05:aula-01:c2:b": "When the scintillator gives off light",
        "option:rtg-2026:m05:aula-01:c2:c": "When the readout signal is digitized",
        "option:rtg-2026:m05:aula-01:c2:d": "When the image is opened on the monitor"
      },
      "feedback": {
        "correct": "Exactly. Digitization converts the charge read from each detector element to a numeric value.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-02:c1": {
      "prompt": "A grid covers 25 cm with 500 pixels across. What's the width of each pixel?",
      "options": {
        "option:rtg-2026:m05:aula-02:c1:a": "0.05 mm",
        "option:rtg-2026:m05:aula-02:c1:b": "0.5 mm",
        "option:rtg-2026:m05:aula-02:c1:c": "5 mm",
        "option:rtg-2026:m05:aula-02:c1:d": "20 mm"
      },
      "feedback": {
        "correct": "Exactly. Divide 250 mm by 500 pixels to get 0.5 mm per pixel.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-02:c2": {
      "prompt": "How many different values can a pixel store with 10 bits?",
      "options": {
        "option:rtg-2026:m05:aula-02:c2:a": "10 values",
        "option:rtg-2026:m05:aula-02:c2:b": "20 values",
        "option:rtg-2026:m05:aula-02:c2:c": "512 values",
        "option:rtg-2026:m05:aula-02:c2:d": "1,024 values"
      },
      "feedback": {
        "correct": "Exactly. Two to the power of 10 gives 1,024 values, from 0 to 1,023.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-03:c1": {
      "prompt": "A data sheet describes a structure with sharp edges and a smooth background. Its brightness is nearly the same as the surrounding tissue. What's limiting this image?",
      "options": {
        "option:rtg-2026:m05:aula-03:c1:a": "High noise",
        "option:rtg-2026:m05:aula-03:c1:b": "Low spatial resolution",
        "option:rtg-2026:m05:aula-03:c1:c": "Low contrast",
        "option:rtg-2026:m05:aula-03:c1:d": "Small matrix"
      },
      "feedback": {
        "correct": "Exactly. A small difference in brightness between the structure and its surroundings means low contrast.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-03:c2": {
      "prompt": "Which description matches an image with high noise and good sharpness?",
      "options": {
        "option:rtg-2026:m05:aula-03:c2:a": "Sharp edges and a grainy background",
        "option:rtg-2026:m05:aula-03:c2:b": "Smeared edges and a smooth background",
        "option:rtg-2026:m05:aula-03:c2:c": "Sharp edges and a smooth background",
        "option:rtg-2026:m05:aula-03:c2:d": "Smeared edges and a grainy background"
      },
      "feedback": {
        "correct": "Exactly. Sharp edges and high noise can appear together. The grain tells you about noise.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-04:c1": {
      "prompt": "You adjust window level and width and then close the image. What happened to the stored pixel values?",
      "options": {
        "option:rtg-2026:m05:aula-04:c1:a": "They stayed the same",
        "option:rtg-2026:m05:aula-04:c1:b": "They were overwritten with the new gray levels",
        "option:rtg-2026:m05:aula-04:c1:c": "They were reduced to the range shown on the screen",
        "option:rtg-2026:m05:aula-04:c1:d": "Values outside the window range were erased"
      },
      "feedback": {
        "correct": "Exactly. Windowing controls how stored values are mapped to brightness. The stored values are unchanged.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-04:c2": {
      "prompt": "Which situation can't be resolved with windowing or processing?",
      "options": {
        "option:rtg-2026:m05:aula-04:c2:a": "The image looks too dark on the screen",
        "option:rtg-2026:m05:aula-04:c2:b": "Values close together look too similar",
        "option:rtg-2026:m05:aula-04:c2:c": "The detector saturated in one area",
        "option:rtg-2026:m05:aula-04:c2:d": "The window level is poorly set for the area"
      },
      "feedback": {
        "correct": "Exactly. The saturated pixels all have the maximum value. There's no difference in the stored values for the window to reveal.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-05:c1": {
      "prompt": "In the DICOM hierarchy, what do images in a series have in common?",
      "options": {
        "option:rtg-2026:m05:aula-05:c1:a": "The same unique instance identifier",
        "option:rtg-2026:m05:aula-05:c1:b": "Different patients imaged on the same day",
        "option:rtg-2026:m05:aula-05:c1:c": "The same display window fixed in the file",
        "option:rtg-2026:m05:aula-05:c1:d": "The same study, equipment, and modality"
      },
      "feedback": {
        "correct": "Exactly. A series groups images of one study made on the same equipment with the same modality.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-05:c2": {
      "prompt": "Which system stores the images and makes them available elsewhere on the network?",
      "options": {
        "option:rtg-2026:m05:aula-05:c2:a": "The PACS",
        "option:rtg-2026:m05:aula-05:c2:b": "The modality worklist",
        "option:rtg-2026:m05:aula-05:c2:c": "The digital detector",
        "option:rtg-2026:m05:aula-05:c2:d": "The DICOM header"
      },
      "feedback": {
        "correct": "Exactly. PACS receives images from imaging equipment, archives them, and makes them available at workstations.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-06:c1": {
      "prompt": "A digital image looks light on the screen. What does that tell you about the exposure?",
      "options": {
        "option:rtg-2026:m05:aula-06:c1:a": "Exposure was lower than needed",
        "option:rtg-2026:m05:aula-06:c1:b": "Nothing about the exposure",
        "option:rtg-2026:m05:aula-06:c1:c": "Exposure was higher than needed",
        "option:rtg-2026:m05:aula-06:c1:d": "The exposure index was on target"
      },
      "feedback": {
        "correct": "Exactly. Processing rescales the signal and windowing controls how bright it appears. A light image doesn't tell you the exposure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-06:c2": {
      "prompt": "What does the exposure index tell you?",
      "options": {
        "option:rtg-2026:m05:aula-06:c2:a": "The effective dose the patient received",
        "option:rtg-2026:m05:aula-06:c2:b": "The average brightness of the displayed image",
        "option:rtg-2026:m05:aula-06:c2:c": "The number of repeat images in the study",
        "option:rtg-2026:m05:aula-06:c2:d": "An estimate of detector exposure"
      },
      "feedback": {
        "correct": "Exactly. It estimates the radiation that reached the detector and gives feedback on technique. It isn't a measure of patient dose.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m05:aula-01": {
      "hook": "In indirect conversion, x-rays are converted to what before they become electrical charge?",
      "guided": {
        "prompt": "What do x-rays become first in an indirect detector?",
        "options": {
          "option:rtg-2026:m05:aula-01:rg:a": "Electrical charge formed directly in the semiconductor",
          "option:rtg-2026:m05:aula-01:rg:b": "Light produced by the scintillator",
          "option:rtg-2026:m05:aula-01:rg:c": "Digital values in the detector array",
          "option:rtg-2026:m05:aula-01:rg:d": "Shades of gray on the monitor"
        },
        "feedback": {
          "correct": "Exactly. The scintillator produces light. The photodiode converts that light into electrical charge.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a CR system, the exposed plate has yet to reach the reader. Where is the image information now?",
        "options": {
          "option:rtg-2026:m05:aula-01:rt:a": "In the facility's archive, sent there by the cassette",
          "option:rtg-2026:m05:aula-01:rt:b": "On the workstation monitor, ready to open",
          "option:rtg-2026:m05:aula-01:rt:c": "In the x-ray tube, until the next exposure",
          "option:rtg-2026:m05:aula-01:rt:d": "On the phosphor plate, waiting for readout"
        },
        "feedback": {
          "correct": "Exactly. The CR plate holds the signal until a laser scans it. Then the signal is digitized.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m05:aula-02": {
      "hook": "If the field stays the same and the matrix gets larger, what happens to each pixel?",
      "guided": {
        "prompt": "Keep the field of view fixed and increase the matrix. What happens to the pixels?",
        "options": {
          "option:rtg-2026:m05:aula-02:rg:a": "They shrink because the field has more divisions",
          "option:rtg-2026:m05:aula-02:rg:b": "They get larger because each pixel receives more signal",
          "option:rtg-2026:m05:aula-02:rg:c": "They stay the same because only field size matters",
          "option:rtg-2026:m05:aula-02:rg:d": "They get darker because there are more pixels on screen"
        },
        "feedback": {
          "correct": "Exactly. More pixels across the same width means smaller pixels.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Bit depth increases from 8 to 9 bits. What happens to the number of values each pixel can store?",
        "options": {
          "option:rtg-2026:m05:aula-02:rt:a": "It increases by one, from 256 to 257",
          "option:rtg-2026:m05:aula-02:rt:b": "It stays at 256 values",
          "option:rtg-2026:m05:aula-02:rt:c": "It halves, from 256 to 128",
          "option:rtg-2026:m05:aula-02:rt:d": "It doubles, from 256 to 512"
        },
        "feedback": {
          "correct": "Exactly. Every extra bit doubles the count. Two to the power of 9 equals 512.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m05:aula-03": {
      "hook": "What do we call the grainy appearance that becomes more noticeable when fewer photons reach the detector?",
      "guided": {
        "prompt": "What do we call the random variation that makes an image look grainy?",
        "options": {
          "option:rtg-2026:m05:aula-03:rg:a": "Contrast",
          "option:rtg-2026:m05:aula-03:rg:b": "Noise",
          "option:rtg-2026:m05:aula-03:rg:c": "Blur",
          "option:rtg-2026:m05:aula-03:rg:d": "Distortion"
        },
        "feedback": {
          "correct": "Exactly. Noise is random variation that is more visible when fewer photons reach the detector.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The lab compares two images of a pelvis phantom. Twice as many photons reached the detector for the second image. Everything else stayed the same. What changes in this model?",
        "options": {
          "option:rtg-2026:m05:aula-03:rt:a": "The edges become more distinct",
          "option:rtg-2026:m05:aula-03:rt:b": "Contrast between bone and soft tissue doubles",
          "option:rtg-2026:m05:aula-03:rt:c": "The pixels get smaller",
          "option:rtg-2026:m05:aula-03:rt:d": "The grain decreases"
        },
        "feedback": {
          "correct": "Exactly. More photons reaching the detector make random variation less noticeable, so the image looks smoother.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m05:aula-04": {
      "hook": "When you change the window, what changes about the image?",
      "guided": {
        "prompt": "What does adjusting window level and width change?",
        "options": {
          "option:rtg-2026:m05:aula-04:rg:a": "The dose received during exposure",
          "option:rtg-2026:m05:aula-04:rg:b": "The values acquired by the detector",
          "option:rtg-2026:m05:aula-04:rg:c": "How the image looks on screen",
          "option:rtg-2026:m05:aula-04:rg:d": "The size of the image matrix"
        },
        "feedback": {
          "correct": "Exactly. Level and width change how the values are shown. The values themselves stay the same.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The facility saved the “for processing” image of a test object. The medical physics team wants to view the same data with a different algorithm. What do they need to do?",
        "options": {
          "option:rtg-2026:m05:aula-04:rt:a": "Expose the object again with the same technique",
          "option:rtg-2026:m05:aula-04:rt:b": "Reprocess the stored data",
          "option:rtg-2026:m05:aula-04:rt:c": "Adjust the window until the algorithm changes",
          "option:rtg-2026:m05:aula-04:rt:d": "Replace the detector before opening the image"
        },
        "feedback": {
          "correct": "Exactly. The “for processing” image can be processed again later.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m05:aula-05": {
      "hook": "In DICOM, a study can contain one or more of what, each containing images?",
      "guided": {
        "prompt": "What comes between the study and the image in the DICOM hierarchy?",
        "options": {
          "option:rtg-2026:m05:aula-05:rg:a": "The patient",
          "option:rtg-2026:m05:aula-05:rg:b": "The series",
          "option:rtg-2026:m05:aula-05:rg:c": "The modality worklist",
          "option:rtg-2026:m05:aula-05:rg:d": "The PACS"
        },
        "feedback": {
          "correct": "Exactly. A study contains series. Each series contains images.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate wants to know which exposure settings were used for a test image from a digital radiography (DR) system. Its appearance doesn't help. Where should they look first?",
        "options": {
          "option:rtg-2026:m05:aula-05:rt:a": "At the overall brightness of the image",
          "option:rtg-2026:m05:aula-05:rt:b": "At the size of the file",
          "option:rtg-2026:m05:aula-05:rt:c": "In the image's DICOM header",
          "option:rtg-2026:m05:aula-05:rt:d": "In the name of the folder on the computer"
        },
        "feedback": {
          "correct": "Exactly. In DR systems, exposure parameters are usually recorded in the DICOM header.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m05:aula-06": {
      "hook": "What does low detector exposure tend to add to a digital image?",
      "guided": {
        "prompt": "How does low detector exposure usually appear in a digital image?",
        "options": {
          "option:rtg-2026:m05:aula-06:rg:a": "A lighter image, as with film",
          "option:rtg-2026:m05:aula-06:rg:b": "More grain",
          "option:rtg-2026:m05:aula-06:rg:c": "A darker image, as with film",
          "option:rtg-2026:m05:aula-06:rg:d": "Straight lines across the image"
        },
        "feedback": {
          "correct": "Exactly. With fewer photons at the detector, noise can give the image a grainy appearance.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A test image has unusual contrast. The team reprocesses the same data with the appropriate anatomical protocol. It looks normal with no repeat exposure. Where was the problem?",
        "options": {
          "option:rtg-2026:m05:aula-06:rt:a": "In detector acquisition",
          "option:rtg-2026:m05:aula-06:rt:b": "In patient identification",
          "option:rtg-2026:m05:aula-06:rt:c": "In the PACS archive",
          "option:rtg-2026:m05:aula-06:rt:d": "In processing"
        },
        "feedback": {
          "correct": "Exactly. The acquired data was fine. Using the appropriate processing protocol restored the expected appearance.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
