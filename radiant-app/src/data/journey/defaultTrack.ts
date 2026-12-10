import type { JourneyTrackDefinition } from '../../types/journey';
import { activeCopy } from '../../localization/activeLocale';

export const DEFAULT_JOURNEY_TRACK_DEFINITION: JourneyTrackDefinition = {
    id: 'track:retired',
    get title() { return activeCopy()('journeyYourPath'); },
    initialUnitId: 'unit:retired',
    units: [],
};
