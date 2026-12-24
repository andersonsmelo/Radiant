import { RTG_IMAGES, resolveRtgImage } from './rtgImages';
import { RTG_IMAGE_ALT_EN_US, RTG_IMAGE_ALT_ES, localizeImageResolver } from './rtgImageAlt';
import { RTG_2026_EN_US_OVERLAYS } from './locales/en-US';

const ptAlts = new Set(RTG_IMAGES.map(image => image.alt));
const enAlts = new Set(Object.values(RTG_IMAGE_ALT_EN_US));

/** Todo `imageAlt` de um lote, em qualquer profundidade. */
function imageAlts(value: unknown): string[] {
    if (Array.isArray(value)) return value.flatMap(imageAlts);
    if (value === null || typeof value !== 'object') return [];
    return Object.entries(value).flatMap(([key, child]) =>
        key === 'imageAlt' && typeof child === 'string' ? [child] : imageAlts(child));
}

test('toda imagem do cadastro tem texto alternativo próprio em inglês', () => {
    for (const image of RTG_IMAGES) {
        const alt = RTG_IMAGE_ALT_EN_US[image.id];
        expect({ id: image.id, filled: Boolean(alt?.trim()), samePt: alt === image.alt })
            .toEqual({ id: image.id, filled: true, samePt: false });
    }
    expect(Object.keys(RTG_IMAGE_ALT_EN_US).sort()).toEqual(RTG_IMAGES.map(image => image.id).sort());
});

test('o resolvedor devolve o texto alternativo do idioma e mantém o português como está', () => {
    const { id, alt } = RTG_IMAGES[0];
    expect(localizeImageResolver(resolveRtgImage, 'en-US')(id)).toEqual({ ...resolveRtgImage(id), alt: RTG_IMAGE_ALT_EN_US[id] });
    expect(localizeImageResolver(resolveRtgImage, 'es')(id)).toEqual({ ...resolveRtgImage(id), alt: RTG_IMAGE_ALT_ES[id] });
    expect(localizeImageResolver(resolveRtgImage, 'pt-BR')(id)?.alt).toBe(alt);
    expect(localizeImageResolver(resolveRtgImage, 'en-US')('image:rtg-2026:inexistente')).toBeNull();
});

test('nenhum lote em inglês carrega texto alternativo em português', () => {
    const found = imageAlts(RTG_2026_EN_US_OVERLAYS);
    expect(found.length).toBeGreaterThanOrEqual(12);
    expect(found.filter(alt => ptAlts.has(alt) || !enAlts.has(alt))).toEqual([]);
});
