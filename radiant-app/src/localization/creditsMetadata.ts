// Metadados de apresentação en-US. Autoria, URLs e IDs permanecem no registro gerado.
/** Traduz apenas notas editoriais e conectores nossos em pt-BR no campo author, preservando nomes e títulos originais. */
export function localizeCreditAuthorEnUS(author: string): string {
    return author
        .replace(/,\s*acervo próprio,\s*anonimizado\b/g, ', personal archive, anonymized')
        .replace(/,\s*figura de /g, ', figure by ')
        .replace(/\(derivada de ([^,]+), de /g, '(derived from $1, by ')
        .replace(/\(crédito pedido pelo autor: /g, '(attribution requested by the author: ')
        .replace(/\(edição\)/g, '(editing)')
        .replace(/([A-Za-zÀ-ÿ0-9]) e (?=[A-ZÀ-Ÿ])/g, '$1 and ');
}

export const creditsMetadataEnUS: Readonly<Record<string, { alt: string; modification: string }>> = {
    "image:rtg-2026:m08:torax-pa-adulto-01": {
        "alt": "Portrait grayscale chest radiograph. The upper corners show Dx on the viewer’s left and Sin on the right.",
        "modification": "Reduced in size."
    },
    "image:rtg-2026:m08:torax-perfil-adulto-01": {
        "alt": "Portrait grayscale chest radiograph with no visible text markers.",
        "modification": "Reduced in size."
    },
    "image:rtg-2026:m25:cranio-perfil-01": {
        "alt": "Nearly square grayscale skull radiograph on a dark background. An L appears at bottom right and an empty outlined rectangle at bottom left.",
        "modification": "Reduced in size and converted to JPEG."
    },
    "image:rtg-2026:m28:tc-axial-abdome-figado-01": {
        "alt": "Landscape grayscale CT image on a black background. An oval body outline fills the image, with a P in the lower-left corner.",
        "modification": "Cropped to the axial image, removing the localizer on the right, and converted to JPEG."
    },
    "image:rtg-2026:m28:tc-axial-torax-01": {
        "alt": "Landscape grayscale CT image on a black background. Two large dark areas flank a bright central area. A P appears at bottom left.",
        "modification": "Cropped to the axial image, removing the localizer on the right, and converted to JPEG."
    },
    "image:rtg-2026:m28:tc-coronal-abdome-01": {
        "alt": "Grayscale CT image of the torso from the base of the chest to the hips. The spine appears bright in the center.",
        "modification": "Cropped to the coronal image, removing the localizer and viewer markings on the right, and converted to JPEG."
    },
    "image:rtg-2026:m28:tc-sagital-abdome-01": {
        "alt": "Narrow portrait grayscale CT image. A row of bright rounded structures runs from top to bottom and curves near the base.",
        "modification": "Converted to JPEG."
    },
    "image:rtg-2026:m23:torax-pa-roteiro-01": {
        "alt": "Landscape grayscale chest radiograph with clavicles at the top. A strip in the upper right shows L, ETB, and a circle.",
        "modification": "Reduced in size and converted to grayscale JPEG without cropping."
    },
    "image:rtg-2026:m23:torax-artefato-colar-01": {
        "alt": "Frontal grayscale chest radiograph with clavicles at the top, the heart outline below, and a bright V-shaped line near the center.",
        "modification": "Isolated panel C from figure 2 and converted it to grayscale JPEG."
    },
    "image:rtg-2026:m30:dxa-quadril-coluna-01": {
        "alt": "Side-by-side densitometry images labeled A and B. A shows the upper femur with yellow outlines, rectangles, and lines. B shows vertebrae with yellow bands labeled L1 through L4.",
        "modification": "Recompressed as JPEG without cropping. The Wikimedia Commons copy, File:Morbus_Fabry_DXA_01.jpg, was checked against the source article."
    },
    "image:rtg-2026:m30:dxa-coluna-cimento-01": {
        "alt": "Portrait grayscale lumbar densitometry image. Four stacked white bands labeled L1 through L4 lie over the vertebrae.",
        "modification": "Cropped the left panel of the three-panel figure and converted it to grayscale JPEG."
    },
    "image:rtg-2026:m30:dxa-corpo-inteiro-01": {
        "alt": "Side-by-side portrait images of a whole-body scan. A grayscale skeleton is on the left and a green, yellow, and red body map is on the right. Fine lines cross both images.",
        "modification": "Reduced in size and converted to JPEG without cropping."
    },
    "image:rtg-2026:m28:tc-axial-abdome-superior-01": {
        "alt": "Landscape axial CT of the upper abdomen in grayscale. The front of the body is at the top, with the spine between bright ribs at bottom center.",
        "modification": "Cropped the axial section, applied a soft tissue window (level 40, width 350 HU), enlarged 2.5×, and converted to grayscale JPEG without retouching."
    },
    "image:rtg-2026:m28:tc-axial-pelve-01": {
        "alt": "Landscape grayscale axial CT of the pelvis. Bone appears very bright and soft tissues appear gray.",
        "modification": "Cropped the axial section, applied a soft tissue window (level 40, width 350 HU), enlarged 2.5×, and converted to grayscale JPEG without retouching."
    },
    "image:rtg-2026:m28:tc-axial-pescoco-01": {
        "alt": "Landscape grayscale axial CT of the neck. A dark round area appears near the upper center, with bright bone below.",
        "modification": "Cropped the axial section, applied a soft tissue window (level 40, width 350 HU), enlarged 4×, and converted to grayscale JPEG without retouching."
    },
    "image:rtg-2026:m29:rm-ponderacoes-encefalo-01": {
        "alt": "Three grayscale MR images of the same axial head section, side by side, with differences in brightness.",
        "modification": "Kept the native axial T2. Reformatted sagittal T1 and FLAIR volumes into the T2 plane with linear MPR. Centered and windowed each panel (0.5th–99.7th percentile), resized to 1200 × 424, and converted to grayscale JPEG without retouching."
    },
    "image:rtg-2026:m29:rm-supressao-gordura-01": {
        "alt": "Two stacked grayscale axial MR images of the upper abdomen. Some tissues differ in brightness.",
        "modification": "Kept native images without reformatting. Cropped and windowed both panels from zero to the 99.5th percentile, stacked the original 600 × 434 panels with numbered bands, and combined them as a grayscale JPEG."
    },
    "image:rtg-2026:m29:rm-artefato-movimento-axial-01": {
        "alt": "Axial brain image with blurred internal boundaries and diffuse bands.",
        "modification": "Cropped to separate the panel without resizing, then encoded as grayscale JPEG."
    },
    "image:rtg-2026:m29:rm-artefato-metal-ombro-01": {
        "alt": "Sagittal shoulder image with bright areas grouped around dark spots.",
        "modification": "Cropped to separate the panel without resizing, then encoded as grayscale JPEG."
    },
    "image:rtg-2026:m29:rm-artefato-dobramento-esfera-01": {
        "alt": "Two grayscale views of a test sphere. The first shows a single rounded outline. In the second, bright parts of the sphere appear near opposite edges.",
        "modification": "Cropped both acquisitions to remove the printed caption, then encoded as grayscale JPEG without resizing."
    },
    "image:rtg-2026:m29:rm-movimento-sagital-referencia-01": {
        "alt": "Sagittal grayscale brain image. Several dark sulci stand out from the surrounding gray tissue.",
        "modification": "Cropped to separate the panel without resizing, then encoded as grayscale JPEG."
    },
    "image:rtg-2026:m29:rm-movimento-sagital-artefato-01": {
        "alt": "Sagittal grayscale brain image. Several sulci blend into the surrounding gray regions.",
        "modification": "Cropped to separate the panel without resizing, then encoded as grayscale JPEG."
    },
    "cranio-de-perfil-ossos": {
        "alt": "Lateral skull facing left. The calvarial, lateral skull base, and facial bones have different colors, with sutures between them.",
        "modification": "Removed labels and leader lines, applied the app palette and a dark background, and cropped the frame."
    },
    "esqueleto-axial-apendicular": {
        "alt": "Frontal skeleton from skull to knees. The skull, ribs, sternum, and spine are blue; the shoulders, arms, hips, and thighs are amber.",
        "modification": "Removed background, empty label layer, and feet and flattened the orbital shadows. Removed 78 details smaller than 2.5 source units, retained the bones and original sternum paths, rounded coordinates to 0.1, recolored, and cropped to a transparent 4:3 frame."
    },
    "articulacao-sinovial": {
        "alt": "Cross section of a joint. Two smooth bone ends face a dark blue space surrounded by a thin layer.",
        "modification": "Converted the SMART-Bones “Normal joint” vectors (slide 29) to SVG, removed text, recolored, scaled to 0.62, and cropped to 320 × 240 with a transparent background. The tested collateral ligament from “Knee (2), frontal view” was omitted."
    },
    "linhas-do-cranio": {
        "alt": "Lateral skull with two lines from the external acoustic meatus to the orbit. The frontal skull has a horizontal line across the orbits and a dashed vertical line.",
        "modification": "Removed the background, labels, and leader lines from “Human skull front bones.” Reused the cleaned “Human skull side bones.” Recolored both views in neutral tones and composed them in a 320 × 240 frame. The app adds the reference lines in a separate layer."
    },
    "coluna-regioes": {
        "alt": "Lateral spine with the front of the body on the left. Five colored regions run from the neck to the coccyx along an S curve.",
        "modification": "Removed the frontal view, mirrored the lateral view, recolored the five regions, disks, and outlines, and fit the artwork to a transparent 320 × 240 frame. The original had no labels."
    },
    "vertebra-tipica": {
        "alt": "Superior view of a lumbar vertebra. The body is broad, the arch surrounds a central opening, and processes project to the sides and downward.",
        "modification": "Rendered the “Vertebra” vectors (SMART-Bones, Group 139) as SVG without changing their shapes. Recolored and fitted the source to a transparent 320 × 240 frame. The source had no labels."
    },
    "joelho-frente-e-perfil": {
        "alt": "Two views of the right knee, with the frontal view on the left and the lateral view on the right. The bones have different colors.",
        "modification": "Separated bone silhouettes along original linework without changing their contours. Recolored, cropped vertically, brought the two views closer together, simplified paths, and used a transparent 320 × 240 frame. The source page lists CC BY 2.5 and the SVG metadata lists CC BY 3.0."
    },
    "ossos-do-pe": {
        "alt": "Dorsal view of a right foot turned sideways. The heel is at left, the toes are at right, and the great toe is at the top.",
        "modification": "Removed the background and stylesheet, recolored individual bones, rotated 90° clockwise, and flattened presentation attributes in a 320 × 240 frame. The original shapes and absence of labels were preserved."
    },
    "trato-digestivo": {
        "alt": "Frontal torso from esophagus to rectum. Colored upper abdominal organs appear above bowel loops surrounded by a wider frame.",
        "modification": "Adapted the SMART-Digestive-system vectors (slide 3, Group 5). Retained 750 paths in the crop without redrawing, omitted shapes outside it, recolored by structure, flattened gradients, and framed the artwork at 320 × 240 without a background."
    },
    "marcos-de-superficie": {
        "alt": "Frontal skeleton from neck to upper thigh, with an amber sternum, blue ribs, cyan spine, white pelvis, and pale amber femurs inside the body outline.",
        "modification": "Cropped to the trunk and pelvis and removed the white background and paths outside the crop. Kept 520 of 915 paths, recolored by region, and rounded coordinates to one decimal. The original had no labels."
    },
    "sistema-nervoso": {
        "alt": "Frontal human body with the head in profile. The brain and spinal cord have one color, with a network of nerves in another color.",
        "modification": "Used all 360 shapes from the SMART-Nervous-system source group, including two small circles omitted by the extractor. Recolored, flattened gradients, and fitted to 320 × 240 without a background. Used the author’s CC BY 4.0 source rather than a Commons PNG."
    },
    "femur-proximal-e-quadril": {
        "alt": "Frontal right hip, with the blue hip bone next to a cyan femoral head and an amber neck, trochanters, and shaft.",
        "modification": "Composed the original SMART-Bones pelvis and femur vectors, mirrored and scaled the femur by 1.05, and positioned it using anatomical alignment. Recolored and cropped the right hip to 320 × 240. Used the author’s CC BY 4.0 source rather than a Commons copy."
    },
    "respiracao-diafragma": {
        "alt": "Side-by-side frontal chest diagrams showing exhalation on the left and inhalation on the right, with ribs, sternum, blue lungs, and an amber diaphragm.",
        "modification": "Aligned the two original drawings at the same scale, removed their arrow, labels, and crop rectangle, recolored them, rounded coordinates to 0.1 source units, and fitted them to a transparent 320 × 240 frame."
    },
    "circulacao-dupla": {
        "alt": "Lungs above a four-chamber heart and body, connected by blue and amber vessels with white arrows.",
        "modification": "Removed Illustrator metadata and recolored the artwork. Resolved the five clipping paths into intersections without removing any shapes. Reframed the lungs, heart, body, and capillaries at 4:3, leaving the legs outside the frame. Static artwork on a transparent background."
    },
    "seios-da-face": {
        "alt": "Lateral section of the nose facing left. The frontal sinus is blue and the sphenoid sinus is amber behind the dark nasal cavity.",
        "modification": "Converted all 347 original freeform paths from SMART-ENT slide 4 to SVG without redrawing. Recolored, framed at 320 × 240, and used a transparent background. Used the author’s CC BY 4.0 source rather than a Commons copy."
    },
    "seios-da-face-frente": {
        "alt": "Frontal view of the face from forehead to mouth, with large and small sinus spaces in blue and cyan.",
        "modification": "Converted all 114 original freeform paths from SMART-ENT slide 7 to SVG without redrawing. Recolored, framed at 320 × 240, and used a transparent background. Used the author’s CC BY 4.0 source rather than a Commons copy."
    },
    "sistema-urinario": {
        "alt": "Frontal urinary system with one complete kidney and one cutaway, two ureters, and a bladder opening into a short urethra.",
        "modification": "Centered the SMART-Urinary-system source illustration at 320 × 240. Recolored by structure and flattened gradients. Two ellipses smaller than half a point were not converted. Used the original Servier CC BY 4.0 source rather than a Commons copy."
    },
    "bexiga-e-uretra": {
        "alt": "Open bladder showing internal contours and a short urethra below. The ureters enter from above.",
        "modification": "Enlarged and cropped the lower portion of the same Servier urinary-system artwork without redrawing. Retained shapes crossing the crop, omitted those wholly outside it, and recolored by structure."
    },
    "contraste-no-corpo": {
        "alt": "Two panels. The esophagus, stomach, and intestines are amber on the left. The kidneys, ureters, and bladder are blue on the right.",
        "modification": "Placed the two Servier source illustrations side by side on the same baseline without overlap. Recolored by system, flattened gradients, and rounded path coordinates. Used the author’s CC BY 4.0 sources rather than Commons copies."
    },
    "pelve-de-frente": {
        "alt": "Frontal pelvis with the patient’s right at the viewer’s left. Two broad blue wings surround a central triangular portion, with a pale structure below.",
        "modification": "Rendered all 129 original SMART-Bones paths as unchanged SVG shapes. Recolored and fitted them to a transparent 320 × 240 frame. Used the author’s CC BY 4.0 source rather than a Commons copy."
    },
    "pelve-de-frente-recorte": {
        "alt": "Magnified lower part of the frontal pelvis, with both obturator foramina, the pubic symphysis, and the tip of the coccyx.",
        "modification": "Changed the crop of the frontal pelvis illustration without changing its 129 original paths. Used the same colors in a transparent 320 × 240 frame."
    },
    "osso-longo": {
        "alt": "Whole femur laid horizontally, with a rounded head at left, a long shaft, and a wide end at right. Cyan caps appear at both ends.",
        "modification": "Rotated the SMART-Bones femur 90° and reframed it at 4:3. Recolored without changing any of the 45 paths and used a transparent background. Used the author’s CC BY 4.0 source rather than a Commons copy."
    },
    "coluna-sagital-e-axial": {
        "alt": "Sagittal lumbar spine with the front at left. Stacked textured blocks have blue bands between them, with a canal and nerve roots behind them.",
        "modification": "Rendered the original SMART-Bones vectors as SVG, recolored, and cropped the view at 4:3. Retained the 869 paths intersecting the crop without altering their coordinates. Used the original Servier CC BY 4.0 source."
    },
    "cadeia-de-custodia": {
        "alt": "Chain-of-custody flow. Five cards with arrows and icons run left to right in the top row and right to left below.",
        "modification": "Recolored, scaled, and centered five unchanged Lucide 1.77.0 icon paths. The cards and arrows are original to the app. The static 320 × 240 diagram contains no text."
    },
    "fluxo-de-pesquisa": {
        "alt": "Research study flow. Five cards with arrows and icons run left to right in the top row and right to left below.",
        "modification": "Recolored, scaled, and centered five unchanged Lucide 1.77.0 icon paths. The cards and arrows are original to the app. The static 320 × 240 diagram contains no text."
    },
    "fluxo-ris-pacs": {
        "alt": "Imaging order flow. Five cards with arrows and icons run left to right in the top row and right to left below.",
        "modification": "Recolored, scaled, and centered five unchanged Lucide 1.77.0 icon paths. The cards and arrows are original to the app. The static 320 × 240 diagram contains no text."
    }
};
