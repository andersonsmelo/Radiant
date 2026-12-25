import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { videoAlt } from '../../../localization/diagramCopy';
import { useCopy, useLocale } from '../../../localization/localization';
import { useReducedMotionPreferenceState } from '../../../ui/accessibility/useReducedMotionPreference';
import { RTG_ANIMATIONS } from '../../student-checkpoints/batches/rtgAnimations';
import { ExplainerVideo, explainerPlays } from '../renderers/ExplainerVideo';

/**
 * O vídeo do conceito: toca inteiro uma vez, com as pausas que já estão nele, e fica no quadro da última.
 * O toque recomeça. Onde o vídeo não toca (ver `ExplainerVideo`), é só esse quadro. Id fora do cadastro não desenha nada.
 */
export function ConceptVideo({ id }: { id: string }) {
    const locale = useLocale();
    const t = useCopy();
    const { reducedMotionEnabled, resolved } = useReducedMotionPreferenceState();
    const [play, setPlay] = useState(0);
    if (!Object.hasOwn(RTG_ANIMATIONS, id)) return null;

    const last = RTG_ANIMATIONS[id].pauses.length - 1;
    const label = videoAlt[locale][id];
    const video = <ExplainerVideo videoId={id} view={{ index: last, from: last, play, whole: true }} />;
    return explainerPlays() && resolved && !reducedMotionEnabled ? (
        <Pressable testID="concept-video-replay" accessibilityRole="imagebutton" accessibilityLabel={label}
            accessibilityHint={t('lessonExplainerReplayA11y')} onPress={() => setPlay(play + 1)}>
            {video}
        </Pressable>
    ) : <View accessible accessibilityRole="image" accessibilityLabel={label}>{video}</View>;
}
