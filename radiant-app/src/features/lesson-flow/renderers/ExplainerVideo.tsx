import React, { useState } from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import { Canvas, Image as SkiaImage } from '@shopify/react-native-skia';
import { useReducedMotionPreferenceState } from '../../../ui/accessibility/useReducedMotionPreference';
import { useStepVideo } from '../../../ui/motion';
import { radius } from '../../../ui/styles';
import { galaxyColors } from '../../../ui/theme';
import { RTG_ANIMATIONS, type RtgAnimation } from '../../student-checkpoints/batches/rtgAnimations';

/** `play` muda a cada pedido de tocar; `null` mostra a pausa parada. `from` é a etapa que estava na tela. Com `whole`, toca desde o primeiro quadro, passando pelas pausas anteriores. */
export type ExplainerView = { index: number; from: number; play: number | null; whole?: boolean };

// shortcut: só o iOS toca; no Android fica o quadro parado, até alguém testar lá o vídeo do Skia.
export const explainerPlays = () => Platform.OS === 'ios';

/** O vídeo mudo da animação explicativa: toca até a pausa da etapa e fica no quadro parado dela. */
export function ExplainerVideo({ videoId, view }: { videoId: string; view: ExplainerView }) {
    const animation = Object.hasOwn(RTG_ANIMATIONS, videoId) ? RTG_ANIMATIONS[videoId] : undefined;
    // Etapa sem pausa cadastrada não chega aqui pelo gerador; sem ela, a legenda segue sobre o quadro vazio.
    if (!animation?.pauses[view.index]) return <View testID="explainer-video-missing" style={[styles.frame, { aspectRatio: 4 / 3 }]} />;
    return <Player key={videoId} animation={animation} view={view} />;
}

function Player({ animation: { width, height, video, pauses }, view }: { animation: RtgAnimation; view: ExplainerView }) {
    const { reducedMotionEnabled, resolved } = useReducedMotionPreferenceState();
    const [size, setSize] = useState({ width: 0, height: 0 });
    const plays = explainerPlays() && resolved && !reducedMotionEnabled;
    const { startMs, endMs } = pauses[view.index];
    const { frame, moving } = useStepVideo(plays ? Image.resolveAssetSource(video).uri : null, {
        fromMs: view.index && !view.whole ? pauses[view.index - 1].endMs : 0,
        toMs: (startMs + endMs) / 2,
        play: view.play,
    });
    // Tocando, o quadro parado de baixo é o da etapa anterior, até o vídeo cobrir. Sem vídeo aberto, é o da etapa pedida.
    const still = moving ? view.from : view.index;

    return (
        <View testID="explainer-video" style={[styles.frame, { aspectRatio: width / height }]} onLayout={event => setSize(event.nativeEvent.layout)}
            accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {pauses.map((pause, index) => (
                <Image key={index} testID={`explainer-still-${index}`} source={pause.still} fadeDuration={0} style={[styles.still, index === still ? null : styles.hidden]} />
            ))}
            {moving ? (
                <Canvas testID="explainer-canvas" style={StyleSheet.absoluteFill} pointerEvents="none">
                    <SkiaImage image={frame} x={0} y={0} width={size.width} height={size.height} fit="cover" />
                </Canvas>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    // O fundo dos vídeos é o fundo do app: sem borda, a figura não vira um cartão dentro da tela.
    frame: { width: '100%', overflow: 'hidden', borderRadius: radius.rLg, backgroundColor: galaxyColors.background },
    still: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
    hidden: { opacity: 0 },
});
