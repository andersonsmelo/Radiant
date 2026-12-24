import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { radius } from '../../../ui/styles';
import { galaxyColors } from '../../../ui/theme';
import { RTG_ANIMATIONS } from '../../student-checkpoints/batches/rtgAnimations';

/**
 * A figura da animação explicativa: o quadro parado da pausa de cada etapa.
 * shortcut: o vídeo cadastrado não toca, porque o `useVideo` do Skia 2.2.12 derruba o app no iOS; reverta
 * o commit que retirou o tocador quando a dependência mudar (docs/handoff/trilha-mais-15/TRI-A5-retorno.md).
 */
export function ExplainerVideo({ videoId, index }: { videoId: string; index: number }) {
    const animation = Object.hasOwn(RTG_ANIMATIONS, videoId) ? RTG_ANIMATIONS[videoId] : undefined;
    // Etapa sem pausa cadastrada não chega aqui pelo gerador; sem ela, a legenda segue sobre o quadro vazio.
    if (!animation?.pauses[index]) return <View testID="explainer-video-missing" style={[styles.frame, { aspectRatio: 4 / 3 }]} />;
    return (
        <View testID="explainer-video" style={[styles.frame, { aspectRatio: animation.width / animation.height }]}
            accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {/* Todos montados: a troca de etapa não espera o próximo quadro ser lido. */}
            {animation.pauses.map((pause, at) => (
                <Image key={at} testID={`explainer-still-${at}`} source={pause.still} fadeDuration={0} style={[styles.still, at === index ? null : styles.hidden]} />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    // O fundo dos vídeos é o fundo do app: sem borda, a figura não vira um cartão dentro da tela.
    frame: { width: '100%', overflow: 'hidden', borderRadius: radius.rLg, backgroundColor: galaxyColors.background },
    still: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
    hidden: { opacity: 0 },
});
