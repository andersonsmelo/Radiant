import { createProductionCurriculumCatalog } from './createProductionCurriculumCatalog';
import { PRODUCTION_CATALOG_ENTRIES } from './production-catalog-entries';
import { applyRtgLocaleOverlay, rtgRewardCopy } from './batches/rtgLocaleOverlay';
import { RTG_2026_EN_US_OVERLAYS, RTG_2026_EN_US_PRESENTATIONS } from './batches/locales/en-US/index';
import { getActiveLocale } from '../../localization/activeLocale';
import type { AppLocale } from '../../localization/catalog';

export type ProductionCurriculumCatalogInstance = ReturnType<typeof createProductionCurriculumCatalog>;

const catalogsByLocale = new Map<AppLocale, ProductionCurriculumCatalogInstance>();

function buildCatalogForLocale(locale: AppLocale): ProductionCurriculumCatalogInstance {
    if (locale === 'pt-BR') {
        return createProductionCurriculumCatalog(PRODUCTION_CATALOG_ENTRIES, [], 'pt-BR');
    }
    // O `require` fica aqui para que só o app em espanhol avalie a tradução. Unidade ainda sem aula em
    // `aulas/es/` cai inteira no inglês: a tradução chega em lotes.
    const es = locale === 'es' ? require('./batches/locales/es/index') as typeof import('./batches/locales/es/index') : undefined;
    const localizedEntries = PRODUCTION_CATALOG_ENTRIES.map(entry => {
        const { batchId } = entry.batch;
        const { batch, presentation } = applyRtgLocaleOverlay(
            entry,
            es?.RTG_2026_ES_OVERLAYS[batchId] ?? RTG_2026_EN_US_OVERLAYS[batchId],
            es?.RTG_2026_ES_PRESENTATIONS[batchId] ?? RTG_2026_EN_US_PRESENTATIONS[batchId],
        );
        // O marco de fim de unidade não cai no inglês junto com a aula.
        return { batch, presentation: { ...presentation, reward: { ...presentation.reward, ...rtgRewardCopy(locale, presentation.unitTitle) } } };
    });
    return createProductionCurriculumCatalog(localizedEntries, [], locale);
}

export function getProductionCurriculumCatalog(locale: AppLocale = getActiveLocale()): ProductionCurriculumCatalogInstance {
    let catalog = catalogsByLocale.get(locale);
    if (!catalog) {
        catalog = buildCatalogForLocale(locale);
        catalogsByLocale.set(locale, catalog);
    }
    return catalog;
}

export const ProductionCurriculumCatalog: ProductionCurriculumCatalogInstance = {
    listTracks: () => getProductionCurriculumCatalog().listTracks(),
    listLessonSummaries: () => getProductionCurriculumCatalog().listLessonSummaries(),
    getActivityById: (id: string) => getProductionCurriculumCatalog().getActivityById(id),
    getCheckpointByNodeId: (id: string) => getProductionCurriculumCatalog().getCheckpointByNodeId(id),
    getBatchByCheckpointNodeId: (id: string) => getProductionCurriculumCatalog().getBatchByCheckpointNodeId(id),
    getRecoveryByCheckpointNodeId: (id: string) => getProductionCurriculumCatalog().getRecoveryByCheckpointNodeId(id),
    getJourneyTrackDefinition: (id: string) => getProductionCurriculumCatalog().getJourneyTrackDefinition(id),
};
