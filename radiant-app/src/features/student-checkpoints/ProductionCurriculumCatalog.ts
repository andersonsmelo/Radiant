import { createProductionCurriculumCatalog } from './createProductionCurriculumCatalog';
import { PRODUCTION_CATALOG_ENTRIES } from './production-catalog-entries';
import { applyRtgLocaleOverlay } from './batches/rtgLocaleOverlay';
import { RTG_2026_EN_US_OVERLAYS, RTG_2026_EN_US_PRESENTATIONS } from './batches/locales/en-US/index';
import { getActiveLocale } from '../../localization/activeLocale';
import type { AppLocale } from '../../localization/catalog';

export type ProductionCurriculumCatalogInstance = ReturnType<typeof createProductionCurriculumCatalog>;

const catalogsByLocale = new Map<AppLocale, ProductionCurriculumCatalogInstance>();

function buildCatalogForLocale(locale: AppLocale): ProductionCurriculumCatalogInstance {
    if (locale === 'pt-BR') {
        return createProductionCurriculumCatalog(PRODUCTION_CATALOG_ENTRIES, [], 'pt-BR');
    }
    const localizedEntries = PRODUCTION_CATALOG_ENTRIES.map(entry => applyRtgLocaleOverlay(
        entry,
        RTG_2026_EN_US_OVERLAYS[entry.batch.batchId],
        RTG_2026_EN_US_PRESENTATIONS[entry.batch.batchId],
    ));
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
