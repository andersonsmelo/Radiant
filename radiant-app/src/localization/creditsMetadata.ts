// Metadados de apresentação en-US e es. Autoria, URLs e IDs permanecem no registro gerado.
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
        "alt": "Sagittal grayscale shoulder image.",
        "modification": "Cropped to separate the panel without resizing, then encoded as grayscale JPEG."
    },
    "image:rtg-2026:m29:rm-artefato-dobramento-esfera-01": {
        "alt": "Two grayscale views of a test sphere. The first shows a single rounded outline. In the second, bright parts of the sphere appear near opposite edges.",
        "modification": "Cropped both acquisitions to remove the printed caption, then encoded as grayscale JPEG without resizing."
    },
    "image:rtg-2026:m29:rm-movimento-sagital-referencia-01": {
        "alt": "Sagittal grayscale brain image.",
        "modification": "Cropped to separate the panel without resizing, then encoded as grayscale JPEG."
    },
    "image:rtg-2026:m29:rm-movimento-sagital-artefato-01": {
        "alt": "Sagittal grayscale brain image.",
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

/** As mesmas notas editoriais e conectores, em espanhol. */
export function localizeCreditAuthorEs(author: string): string {
    return author
        .replace(/,\s*acervo próprio,\s*anonimizado\b/g, ', archivo propio, anonimizado')
        .replace(/\(crédito pedido pelo autor: /g, '(crédito solicitado por el autor: ')
        .replace(/\(edição\)/g, '(edición)')
        .replace(/([A-Za-zÀ-ÿ0-9]) e (?=[A-ZÀ-Ÿ])/g, '$1 y ');
}

export const creditsMetadataEs: Readonly<Record<string, { alt: string; modification: string }>> = {
    "image:rtg-2026:m08:torax-pa-adulto-01": {
        "alt": "Radiografía de tórax vertical en escala de grises. En las esquinas superiores se lee Dx, a la izquierda de quien mira, y Sin, a la derecha.",
        "modification": "Tamaño reducido."
    },
    "image:rtg-2026:m08:torax-perfil-adulto-01": {
        "alt": "Radiografía de tórax vertical en escala de grises, sin marcas de texto visibles.",
        "modification": "Tamaño reducido."
    },
    "image:rtg-2026:m25:cranio-perfil-01": {
        "alt": "Radiografía de cráneo casi cuadrada, en escala de grises sobre fondo oscuro. Hay una L abajo a la derecha y un rectángulo vacío, solo con el contorno, abajo a la izquierda.",
        "modification": "Tamaño reducido y conversión a JPEG."
    },
    "image:rtg-2026:m28:tc-axial-abdome-figado-01": {
        "alt": "Imagen de TC horizontal en escala de grises sobre fondo negro. Un contorno ovalado del cuerpo llena la imagen, con una P en la esquina inferior izquierda.",
        "modification": "Se recortó la imagen axial, sin el localizador de la derecha, y se convirtió a JPEG."
    },
    "image:rtg-2026:m28:tc-axial-torax-01": {
        "alt": "Imagen de TC horizontal en escala de grises sobre fondo negro. Dos áreas oscuras grandes rodean un área central clara. Hay una P abajo a la izquierda.",
        "modification": "Se recortó la imagen axial, sin el localizador de la derecha, y se convirtió a JPEG."
    },
    "image:rtg-2026:m28:tc-coronal-abdome-01": {
        "alt": "Imagen de TC del tronco en escala de grises, de la base del tórax a las caderas. La columna aparece clara en el centro.",
        "modification": "Se recortó la imagen coronal, sin el localizador ni las marcas del visor de la derecha, y se convirtió a JPEG."
    },
    "image:rtg-2026:m28:tc-sagital-abdome-01": {
        "alt": "Imagen de TC vertical y estrecha en escala de grises. Una fila de estructuras claras y redondeadas va de arriba abajo y se curva cerca de la base.",
        "modification": "Conversión a JPEG."
    },
    "image:rtg-2026:m23:torax-pa-roteiro-01": {
        "alt": "Radiografía de tórax horizontal en escala de grises, con las clavículas arriba. Una franja en la parte superior derecha muestra L, ETB y un círculo.",
        "modification": "Tamaño reducido y conversión a JPEG en escala de grises, sin recorte."
    },
    "image:rtg-2026:m23:torax-artefato-colar-01": {
        "alt": "Radiografía frontal de tórax en escala de grises, con las clavículas arriba, el contorno del corazón abajo y una línea clara en forma de V cerca del centro.",
        "modification": "Se separó el panel C de la figura 2 y se convirtió a JPEG en escala de grises."
    },
    "image:rtg-2026:m30:dxa-quadril-coluna-01": {
        "alt": "Imágenes de densitometría, una junto a la otra, con las letras A y B. A muestra la parte superior del fémur con contornos, rectángulos y líneas amarillas. B muestra vértebras con franjas amarillas marcadas de L1 a L4.",
        "modification": "Se volvió a comprimir como JPEG, sin recorte. La copia de Wikimedia Commons, File:Morbus_Fabry_DXA_01.jpg, se cotejó con el artículo de origen."
    },
    "image:rtg-2026:m30:dxa-coluna-cimento-01": {
        "alt": "Imagen vertical de densitometría lumbar en escala de grises. Cuatro franjas blancas apiladas, marcadas de L1 a L4, están sobre las vértebras.",
        "modification": "Se recortó el panel izquierdo de la figura de tres paneles y se convirtió a JPEG en escala de grises."
    },
    "image:rtg-2026:m30:dxa-corpo-inteiro-01": {
        "alt": "Imágenes verticales de un examen de cuerpo entero, una junto a la otra. A la izquierda hay un esqueleto en escala de grises y a la derecha un mapa del cuerpo en verde, amarillo y rojo. Líneas finas cruzan ambas imágenes.",
        "modification": "Tamaño reducido y conversión a JPEG, sin recorte."
    },
    "image:rtg-2026:m28:tc-axial-abdome-superior-01": {
        "alt": "TC axial horizontal del abdomen superior en escala de grises. La parte anterior del cuerpo está arriba, con la columna entre costillas claras abajo, en el centro.",
        "modification": "Se recortó el corte axial, se aplicó una ventana de tejido blando (nivel 40, ancho 350 UH), se amplió 2,5× y se convirtió a JPEG en escala de grises, sin retoques."
    },
    "image:rtg-2026:m28:tc-axial-pelve-01": {
        "alt": "TC axial horizontal de la pelvis en escala de grises. El hueso aparece muy claro y los tejidos blandos, grises.",
        "modification": "Se recortó el corte axial, se aplicó una ventana de tejido blando (nivel 40, ancho 350 UH), se amplió 2,5× y se convirtió a JPEG en escala de grises, sin retoques."
    },
    "image:rtg-2026:m28:tc-axial-pescoco-01": {
        "alt": "TC axial horizontal del cuello en escala de grises. Hay un área oscura redondeada cerca del centro superior, con hueso claro abajo.",
        "modification": "Se recortó el corte axial, se aplicó una ventana de tejido blando (nivel 40, ancho 350 UH), se amplió 4× y se convirtió a JPEG en escala de grises, sin retoques."
    },
    "image:rtg-2026:m29:rm-ponderacoes-encefalo-01": {
        "alt": "Tres imágenes de RM en escala de grises del mismo corte axial de la cabeza, una junto a la otra, con diferencias de brillo.",
        "modification": "Se conservó el T2 axial nativo. Los volúmenes sagitales T1 y FLAIR se reformatearon al plano del T2 con MPR lineal. Cada panel se centró y recibió su ventana (percentiles 0,5 a 99,7), se ajustó a 1200 × 424 y se convirtió a JPEG en escala de grises, sin retoques."
    },
    "image:rtg-2026:m29:rm-supressao-gordura-01": {
        "alt": "Dos imágenes axiales de RM del abdomen superior, apiladas y en escala de grises. Algunos tejidos tienen brillo diferente.",
        "modification": "Se conservaron las imágenes nativas, sin reformatear. Ambos paneles se recortaron y recibieron ventana de cero al percentil 99,5; los paneles originales de 600 × 434 se apilaron con franjas numeradas y se unieron en un JPEG en escala de grises."
    },
    "image:rtg-2026:m29:rm-artefato-movimento-axial-01": {
        "alt": "Imagen axial del encéfalo con límites internos borrosos y bandas difusas.",
        "modification": "Se recortó para separar el panel, sin cambiar el tamaño, y se guardó como JPEG en escala de grises."
    },
    "image:rtg-2026:m29:rm-artefato-metal-ombro-01": {
        "alt": "Imagen sagital de un hombro en escala de grises.",
        "modification": "Se recortó para separar el panel, sin cambiar el tamaño, y se guardó como JPEG en escala de grises."
    },
    "image:rtg-2026:m29:rm-artefato-dobramento-esfera-01": {
        "alt": "Dos vistas en escala de grises de una esfera de prueba. La primera muestra un único contorno redondeado. En la segunda, partes claras de la esfera aparecen cerca de bordes opuestos.",
        "modification": "Se recortaron ambas adquisiciones para quitar la leyenda impresa y se guardaron como JPEG en escala de grises, sin cambiar el tamaño."
    },
    "image:rtg-2026:m29:rm-movimento-sagital-referencia-01": {
        "alt": "Imagen sagital del encéfalo en escala de grises.",
        "modification": "Se recortó para separar el panel, sin cambiar el tamaño, y se guardó como JPEG en escala de grises."
    },
    "image:rtg-2026:m29:rm-movimento-sagital-artefato-01": {
        "alt": "Imagen sagital del encéfalo en escala de grises.",
        "modification": "Se recortó para separar el panel, sin cambiar el tamaño, y se guardó como JPEG en escala de grises."
    },
    "cranio-de-perfil-ossos": {
        "alt": "Cráneo en vista lateral hacia la izquierda. Los huesos de la bóveda, de la base lateral y de la cara tienen colores diferentes, con suturas entre ellos.",
        "modification": "Se quitaron los rótulos y las líneas de referencia, se aplicaron la paleta de la app y un fondo oscuro, y se recortó el encuadre."
    },
    "esqueleto-axial-apendicular": {
        "alt": "Esqueleto de frente, del cráneo a las rodillas. El cráneo, las costillas, el esternón y la columna son azules; los hombros, los brazos, las caderas y los muslos, ámbar.",
        "modification": "Se quitaron el fondo, la capa vacía de rótulos y los pies, y se aplanaron las sombras de las órbitas. Se eliminaron 78 detalles menores de 2,5 unidades de origen, se conservaron los huesos y los trazados originales del esternón, se redondearon las coordenadas a 0,1, se recoloreó y se recortó a un encuadre transparente 4:3."
    },
    "articulacao-sinovial": {
        "alt": "Corte de una articulación. Dos extremos óseos lisos frente a un espacio azul oscuro rodeado por una capa fina.",
        "modification": "Los vectores \"Normal joint\" de SMART-Bones (diapositiva 29) se convirtieron a SVG, sin texto, se recolorearon, se escalaron a 0,62 y se recortaron a 320 × 240 con fondo transparente. Se omitió el ligamento colateral de \"Knee (2), frontal view\", que se había probado."
    },
    "linhas-do-cranio": {
        "alt": "Cráneo en vista lateral con dos líneas del conducto auditivo externo a la órbita. El cráneo de frente tiene una línea horizontal por las órbitas y una línea vertical discontinua.",
        "modification": "Se quitaron el fondo, los rótulos y las líneas de referencia de \"Human skull front bones\". Se reutilizó \"Human skull side bones\" ya limpio. Ambas vistas se recolorearon en tonos neutros y se compusieron en un encuadre de 320 × 240. La app añade las líneas de referencia en una capa aparte."
    },
    "coluna-regioes": {
        "alt": "Columna en vista lateral con la parte anterior del cuerpo a la izquierda. Cinco regiones de colores van del cuello al cóccix a lo largo de una curva en S.",
        "modification": "Se quitó la vista frontal, se invirtió la vista lateral como en un espejo, se recolorearon las cinco regiones, los discos y los contornos, y se ajustó la ilustración a un encuadre transparente de 320 × 240. El original no tenía rótulos."
    },
    "vertebra-tipica": {
        "alt": "Vista superior de una vértebra lumbar. El cuerpo es ancho, el arco rodea una abertura central y las apófisis se proyectan hacia los lados y hacia abajo.",
        "modification": "Los vectores \"Vertebra\" (SMART-Bones, Group 139) se generaron como SVG sin cambiar sus formas. Se recolorearon y se ajustaron a un encuadre transparente de 320 × 240. La fuente no tenía rótulos."
    },
    "joelho-frente-e-perfil": {
        "alt": "Dos vistas de la rodilla derecha, la frontal a la izquierda y la lateral a la derecha. Los huesos tienen colores diferentes.",
        "modification": "Se separaron las siluetas de los huesos por las líneas originales, sin cambiar sus contornos. Se recoloreó, se recortó en vertical, se acercaron las dos vistas, se simplificaron los trazados y se usó un encuadre transparente de 320 × 240. La página de origen indica CC BY 2.5 y los metadatos del SVG indican CC BY 3.0."
    },
    "ossos-do-pe": {
        "alt": "Vista dorsal de un pie derecho girado de lado. El talón está a la izquierda, los dedos a la derecha y el dedo gordo arriba.",
        "modification": "Se quitaron el fondo y la hoja de estilos, se recoloreó cada hueso, se giró 90° en sentido horario y se aplanaron los atributos de presentación en un encuadre de 320 × 240. Se conservaron las formas originales, que no tenían rótulos."
    },
    "trato-digestivo": {
        "alt": "Tronco de frente, del esófago al recto. Los órganos del abdomen superior, en colores, aparecen sobre las asas intestinales, rodeadas por un marco más ancho.",
        "modification": "Se adaptaron los vectores de SMART-Digestive-system (diapositiva 3, Group 5). Se conservaron 750 trazados dentro del recorte sin redibujarlos, se omitieron las formas de fuera, se recoloreó por estructura, se aplanaron los degradados y se encuadró a 320 × 240 sin fondo."
    },
    "marcos-de-superficie": {
        "alt": "Esqueleto de frente, del cuello a la parte superior del muslo, con esternón ámbar, costillas azules, columna cian, pelvis blanca y fémures ámbar claro dentro del contorno del cuerpo.",
        "modification": "Se recortó al tronco y la pelvis, y se quitaron el fondo blanco y los trazados de fuera del recorte. Se conservaron 520 de 915 trazados, se recoloreó por región y se redondearon las coordenadas a un decimal. El original no tenía rótulos."
    },
    "sistema-nervoso": {
        "alt": "Cuerpo humano de frente con la cabeza de lado. El encéfalo y la médula espinal tienen un color, y una red de nervios, otro.",
        "modification": "Se usaron las 360 formas del grupo de origen de SMART-Nervous-system, incluidos dos círculos pequeños que el extractor omitía. Se recoloreó, se aplanaron los degradados y se ajustó a 320 × 240 sin fondo. Se usó la fuente CC BY 4.0 del autor en lugar de un PNG de Commons."
    },
    "femur-proximal-e-quadril": {
        "alt": "Cadera derecha de frente, con el hueso coxal azul junto a una cabeza femoral cian y el cuello, los trocánteres y la diáfisis en ámbar.",
        "modification": "Se compusieron los vectores originales de pelvis y fémur de SMART-Bones; el fémur se invirtió como en un espejo, se escaló a 1,05 y se colocó según la alineación anatómica. Se recoloreó y se recortó la cadera derecha a 320 × 240. Se usó la fuente CC BY 4.0 del autor en lugar de una copia de Commons."
    },
    "respiracao-diafragma": {
        "alt": "Esquemas del tórax de frente, uno junto al otro, con la espiración a la izquierda y la inspiración a la derecha, con costillas, esternón, pulmones azules y un diafragma ámbar.",
        "modification": "Se alinearon los dos dibujos originales a la misma escala, se quitaron la flecha, los rótulos y el rectángulo de recorte, se recolorearon, se redondearon las coordenadas a 0,1 unidades de origen y se ajustaron a un encuadre transparente de 320 × 240."
    },
    "circulacao-dupla": {
        "alt": "Pulmones sobre un corazón de cuatro cavidades y un cuerpo, conectados por vasos azules y ámbar con flechas blancas.",
        "modification": "Se quitaron los metadatos de Illustrator y se recoloreó la ilustración. Los cinco trazados de recorte se resolvieron como intersecciones, sin eliminar ninguna forma. Se reencuadraron pulmones, corazón, cuerpo y capilares a 4:3, con las piernas fuera del encuadre. Ilustración estática sobre fondo transparente."
    },
    "seios-da-face": {
        "alt": "Corte lateral de la nariz hacia la izquierda. El seno frontal es azul y el seno esfenoidal, ámbar, detrás de la cavidad nasal oscura.",
        "modification": "Los 347 trazados originales de la diapositiva 4 de SMART-ENT se convirtieron a SVG sin redibujarlos. Se recolorearon y se encuadraron a 320 × 240 con fondo transparente. Se usó la fuente CC BY 4.0 del autor en lugar de una copia de Commons."
    },
    "seios-da-face-frente": {
        "alt": "Cara de frente, de la frente a la boca, con cavidades de los senos, grandes y pequeñas, en azul y cian.",
        "modification": "Los 114 trazados originales de la diapositiva 7 de SMART-ENT se convirtieron a SVG sin redibujarlos. Se recolorearon y se encuadraron a 320 × 240 con fondo transparente. Se usó la fuente CC BY 4.0 del autor en lugar de una copia de Commons."
    },
    "sistema-urinario": {
        "alt": "Sistema urinario de frente con un riñón entero y otro en corte, dos uréteres y una vejiga que se abre en una uretra corta.",
        "modification": "La ilustración de origen de SMART-Urinary-system se centró a 320 × 240. Se recoloreó por estructura y se aplanaron los degradados. No se convirtieron dos elipses menores de medio punto. Se usó la fuente original de Servier, CC BY 4.0, en lugar de una copia de Commons."
    },
    "bexiga-e-uretra": {
        "alt": "Vejiga abierta que muestra los contornos internos y una uretra corta abajo. Los uréteres entran desde arriba.",
        "modification": "Se amplió y se recortó la parte inferior de la misma ilustración del sistema urinario de Servier, sin redibujarla. Se conservaron las formas que cruzan el recorte, se omitieron las que quedan totalmente fuera y se recoloreó por estructura."
    },
    "contraste-no-corpo": {
        "alt": "Dos paneles. El esófago, el estómago y los intestinos son ámbar a la izquierda. Los riñones, los uréteres y la vejiga son azules a la derecha.",
        "modification": "Se colocaron las dos ilustraciones de origen de Servier, una junto a la otra, en la misma línea de base y sin superposición. Se recoloreó por sistema, se aplanaron los degradados y se redondearon las coordenadas. Se usaron las fuentes CC BY 4.0 del autor en lugar de copias de Commons."
    },
    "pelve-de-frente": {
        "alt": "Pelvis de frente, con el lado derecho del paciente a la izquierda de quien mira. Dos alas azules anchas rodean una parte central triangular, con una estructura clara abajo.",
        "modification": "Los 129 trazados originales de SMART-Bones se generaron como formas SVG sin cambios. Se recolorearon y se ajustaron a un encuadre transparente de 320 × 240. Se usó la fuente CC BY 4.0 del autor en lugar de una copia de Commons."
    },
    "pelve-de-frente-recorte": {
        "alt": "Parte inferior de la pelvis de frente, ampliada, con los dos agujeros obturadores, la sínfisis púbica y la punta del cóccix.",
        "modification": "Se cambió el recorte de la ilustración de la pelvis de frente, sin alterar sus 129 trazados originales. Se usaron los mismos colores en un encuadre transparente de 320 × 240."
    },
    "osso-longo": {
        "alt": "Fémur entero en horizontal, con la cabeza redondeada a la izquierda, una diáfisis larga y un extremo ancho a la derecha. Hay capas cian en ambos extremos.",
        "modification": "El fémur de SMART-Bones se giró 90° y se reencuadró a 4:3. Se recoloreó sin cambiar ninguno de los 45 trazados y se usó un fondo transparente. Se usó la fuente CC BY 4.0 del autor en lugar de una copia de Commons."
    },
    "coluna-sagital-e-axial": {
        "alt": "Columna lumbar en corte sagital con la parte anterior a la izquierda. Bloques texturizados apilados tienen bandas azules entre ellos, con un canal y raíces nerviosas detrás.",
        "modification": "Los vectores originales de SMART-Bones se generaron como SVG, se recolorearon y se recortó la vista a 4:3. Se conservaron los 869 trazados que cruzan el recorte, sin alterar sus coordenadas. Se usó la fuente original de Servier, CC BY 4.0."
    },
    "cadeia-de-custodia": {
        "alt": "Flujo de la cadena de custodia. Cinco tarjetas con flechas e iconos van de izquierda a derecha en la fila superior y de derecha a izquierda abajo.",
        "modification": "Se recolorearon, escalaron y centraron cinco trazados de iconos de Lucide 1.77.0, sin cambios. Las tarjetas y las flechas son propias de la app. El diagrama estático de 320 × 240 no contiene texto."
    },
    "fluxo-de-pesquisa": {
        "alt": "Flujo de un estudio de investigación. Cinco tarjetas con flechas e iconos van de izquierda a derecha en la fila superior y de derecha a izquierda abajo.",
        "modification": "Se recolorearon, escalaron y centraron cinco trazados de iconos de Lucide 1.77.0, sin cambios. Las tarjetas y las flechas son propias de la app. El diagrama estático de 320 × 240 no contiene texto."
    },
    "fluxo-ris-pacs": {
        "alt": "Flujo de una solicitud de imagen. Cinco tarjetas con flechas e iconos van de izquierda a derecha en la fila superior y de derecha a izquierda abajo.",
        "modification": "Se recolorearon, escalaron y centraron cinco trazados de iconos de Lucide 1.77.0, sin cambios. Las tarjetas y las flechas son propias de la app. El diagrama estático de 320 × 240 no contiene texto."
    },
};
