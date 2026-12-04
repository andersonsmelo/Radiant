// Texto alternativo das imagens do cadastro (content-manifest/rtg-2026/imagens.json) por idioma.
// O português continua no cadastro e nos lotes gerados; aqui fica só o que o outro idioma troca.
// Sem imports de valor: o gerador (scripts/content/build-rtg-batches.mjs) carrega este módulo.
import type { InteractionImageResolver } from '../../lesson-flow/renderers/InteractionImageSource';

export const RTG_IMAGE_ALT_EN_US: Readonly<Record<string, string>> = {
    'image:rtg-2026:m08:torax-pa-adulto-01': 'Grayscale chest radiograph in portrait format. The upper corners carry the text markers Dx, on the viewer’s left, and Sin, on the right.',
    'image:rtg-2026:m08:torax-perfil-adulto-01': 'Grayscale chest radiograph in portrait format. There are no visible text markers.',
    'image:rtg-2026:m25:cranio-perfil-01': 'Grayscale skull radiograph in a nearly square format, on a dark background. There is a letter L in the lower right corner and an empty rectangle, outline only, in the lower left corner.',
    'image:rtg-2026:m28:tc-axial-abdome-figado-01': 'Grayscale CT image on a black background, in landscape format. An oval outline of the body fills the image, and there is a letter P in the lower left corner. There are no other text markers.',
    'image:rtg-2026:m28:tc-axial-torax-01': 'Grayscale CT image on a black background, in landscape format. Two large dark areas flank a bright central region, and there is a letter P in the lower left corner. There are no other text markers.',
    'image:rtg-2026:m28:tc-coronal-abdome-01': 'Grayscale CT image on a black background, in portrait format. A bright vertical column runs down the center of the torso between softer gray structures. There are no text markers.',
    'image:rtg-2026:m28:tc-sagital-abdome-01': 'Grayscale CT image in a narrow portrait format. A column of bright, rounded structures runs from top to bottom, curving at the lower end. There are no visible text markers.',
    'image:rtg-2026:m23:torax-pa-roteiro-01': 'Grayscale chest radiograph in landscape format, with the clavicles at the top. In the upper right corner there is a strip with the letter L, the letters ETB, and a circle.',
    'image:rtg-2026:m23:torax-artefato-colar-01': 'Grayscale frontal chest radiograph, with the clavicles at the top, the outline of the heart in the lower half, and a bright V-shaped line over the center of the image.',
    'image:rtg-2026:m30:dxa-quadril-coluna-01': 'Two side-by-side images from a bone densitometry exam, labeled A and B. A, on the left, shows the upper femur, with yellow outlines, rectangles, and lines drawn over it. B, on the right, shows a column of vertebrae, with four stacked yellow bands labeled L1, L2, L3, and L4.',
    'image:rtg-2026:m30:dxa-coluna-cimento-01': 'Bone densitometry image of the lumbar spine, in grayscale and portrait format, with four stacked white bands, labeled L1, L2, L3, and L4, over a row of vertebrae.',
    'image:rtg-2026:m30:dxa-corpo-inteiro-01': 'Two side-by-side images from a whole-body exam, in portrait format. On the left, the skeleton in grayscale on a black background. On the right, the body in a green, yellow, and red color map. Thin dividing lines cross both images.',
    'image:rtg-2026:m28:tc-axial-abdome-superior-01': 'CT image of an axial slice of the upper abdomen, in grayscale on a black background, in landscape format. The front of the body is at the top, and the spine appears at the bottom, in the middle, between very bright ribs.',
    'image:rtg-2026:m28:tc-axial-pelve-01': 'CT image of an axial slice of the pelvis, in grayscale on a black background, in landscape format. The bones appear very bright and the soft tissues in shades of gray.',
    'image:rtg-2026:m28:tc-axial-pescoco-01': 'CT image of an axial slice of the neck, in grayscale on a black background, in landscape format. There is a round black shape in the middle, near the top, and very bright bones at the bottom.',
    'image:rtg-2026:m29:rm-ponderacoes-encefalo-01': 'Three MRI images of the same axial slice of the head, side by side, in grayscale on a black background, with different brightness levels across the three panels.',
    'image:rtg-2026:m29:rm-supressao-gordura-01': 'Two axial MRI slices of the upper abdomen, stacked in grayscale, with different brightness in some tissues.',
    'image:rtg-2026:m29:rm-artefato-movimento-axial-01': 'Axial slice of the brain in grayscale, with poorly defined internal outlines and diffuse bands.',
    'image:rtg-2026:m29:rm-artefato-metal-ombro-01': 'Grayscale sagittal MRI slice of a shoulder showing bone, soft tissues, and localized regions of high contrast near the joint.',
    'image:rtg-2026:m29:rm-artefato-dobramento-esfera-01': 'Two grayscale images of a test sphere. In the first, there is a single rounded outline. In the second, bright parts of the sphere appear at opposite edges.',
    'image:rtg-2026:m29:rm-movimento-sagital-referencia-01': 'Grayscale sagittal MRI slice of the brain showing cortical folds and internal structures across the cerebral hemisphere.',
    'image:rtg-2026:m29:rm-movimento-sagital-artefato-01': 'Grayscale sagittal MRI slice of the brain at the same midline level, showing cortical folds and internal structures.',
};

/** O mesmo resolvedor, com o texto alternativo do idioma. Em pt-BR devolve o resolvedor intacto. */
export function localizeImageResolver(resolve: InteractionImageResolver, locale: 'pt-BR' | 'en-US'): InteractionImageResolver {
    if (locale !== 'en-US') return resolve;
    return ref => {
        const image = resolve(ref);
        const alt = RTG_IMAGE_ALT_EN_US[ref];
        return image && alt ? { ...image, alt } : image;
    };
}
