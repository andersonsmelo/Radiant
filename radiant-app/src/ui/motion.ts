// src/ui/motion.ts
/**
 * Radiant Motion Referential Layer
 * Aligned with RADIANT_UI_KIT.md motion tokens
 */

import { createElement, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Easing, Pressable } from 'react-native';
import {
    default as Reanimated,
    Easing as ReanimatedEasing,
    Extrapolation,
    cancelAnimation,
    interpolate,
    interpolateColor,
    runOnJS,
    useAnimatedProps,
    useAnimatedReaction,
    useAnimatedStyle,
    useDerivedValue,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withSpring,
    withTiming,
    type DerivedValue,
    type SharedValue,
} from 'react-native-reanimated';
import { useVideo } from '@shopify/react-native-skia';
import { G, Path } from 'react-native-svg';
import { useReducedMotionPreference, useReducedMotionPreferenceState } from './accessibility/useReducedMotionPreference';
import { useScreenFocused } from './useScreenFocused';
import { galaxyColors, hudIconTones } from './theme';
import { layerOrigin, layerStyleAt } from './diagrams/diagramMotion';
import type { DiagramLayer } from './diagrams/diagramTypes';

// ============================================================================
// DURATION TOKENS (milliseconds)
// ============================================================================
export const duration = {
    micro: 180,     // 150-200ms: micro-interactions
    ui: 220,        // 200-250ms: standard UI transitions
    celebrate: 600, // 450-650ms: success, rewards
};

// ============================================================================
// EASING FUNCTIONS
// ============================================================================
export const easing = {
    out: Easing.bezier(0.22, 1, 0.36, 1),
    spring: Easing.bezier(0.34, 1.56, 0.64, 1),
    inOut: Easing.bezier(0.4, 0, 0.2, 1),
};

export const motionPreset = {
    journeyEnter: {
        translateY: 10,
        duration: duration.ui,
    },
    lessonStepEnter: {
        translateY: 12,
        duration: duration.ui,
    },
    celebration: {
        scaleFrom: 0.96,
        duration: duration.celebrate,
    },
} as const;

export function resolveMotionValue<T>(animatedValue: T, reducedMotionValue: T, reducedMotionEnabled: boolean): T {
    return reducedMotionEnabled ? reducedMotionValue : animatedValue;
}

// ============================================================================
// ANIMATION HELPERS
// ============================================================================

/**
 * Fade in with upward slide
 * Initial: opacity=0, translateY=8
 * Final: opacity=1, translateY=0
 */
export function useFadeInUp(customDuration?: number) {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(8)).current;
    const reducedMotionEnabled = useReducedMotionPreference();

    const animateIn = useCallback(() => {
        if (reducedMotionEnabled) {
            opacity.setValue(1);
            translateY.setValue(0);
            return;
        }

        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 1,
                duration: customDuration ?? duration.ui,
                easing: easing.out,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: customDuration ?? duration.ui,
                easing: easing.out,
                useNativeDriver: true,
            }),
        ]).start();
    }, [customDuration, opacity, reducedMotionEnabled, translateY]);

    const style = {
        opacity,
        transform: [{ translateY }],
    };

    return { opacity, translateY, style, animateIn };
}

/**
 * Scale pop animation
 * Initial: scale=0.98
 * Final: scale=1
 */
export function useScalePop(customDuration?: number) {
    const scale = useRef(new Animated.Value(0.98)).current;
    const reducedMotionEnabled = useReducedMotionPreference();

    const animateIn = useCallback(() => {
        if (reducedMotionEnabled) {
            scale.setValue(1);
            return;
        }

        Animated.timing(scale, {
            toValue: 1,
            duration: customDuration ?? duration.micro,
            easing: easing.out,
            useNativeDriver: true,
        }).start();
    }, [customDuration, reducedMotionEnabled, scale]);

    const style = {
        transform: [{ scale }],
    };

    return { scale, style, animateIn };
}

/**
 * Shake error animation
 * Sequence: 0 -> -6 -> 6 -> -4 -> 4 -> 0
 * Subtle horizontal shake for error feedback
 */
export function useShakeError() {
    const translateX = useRef(new Animated.Value(0)).current;
    const reducedMotionEnabled = useReducedMotionPreference();

    const animateIn = useCallback(() => {
        if (reducedMotionEnabled) {
            translateX.setValue(0);
            return;
        }

        const shakeDuration = duration.micro * 2;
        const step = shakeDuration / 6;

        Animated.sequence([
            Animated.timing(translateX, {
                toValue: -6,
                duration: step,
                easing: easing.inOut,
                useNativeDriver: true,
            }),
            Animated.timing(translateX, {
                toValue: 6,
                duration: step,
                easing: easing.inOut,
                useNativeDriver: true,
            }),
            Animated.timing(translateX, {
                toValue: -4,
                duration: step,
                easing: easing.inOut,
                useNativeDriver: true,
            }),
            Animated.timing(translateX, {
                toValue: 4,
                duration: step,
                easing: easing.inOut,
                useNativeDriver: true,
            }),
            Animated.timing(translateX, {
                toValue: 0,
                duration: step * 2,
                easing: easing.out,
                useNativeDriver: true,
            }),
        ]).start();
    }, [reducedMotionEnabled, translateX]);

    const style = {
        transform: [{ translateX }],
    };

    return { translateX, style, animateIn };
}

/**
 * Descida do relevo na pressão: a face desce `depth` pt em `duration.micro` e
 * volta ao soltar; sob "reduzir movimento" vai de uma vez. Desabilitada, não
 * desce. Devolve o estilo animado (para a face) e os manipuladores de pressão.
 */
export function usePressDescend(depth: number, disabled = false) {
    const reducedMotionEnabled = useReducedMotionPreference();
    const translateY = useSharedValue(0);
    const style = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }));
    const moveTo = (target: number) => {
        translateY.value = reducedMotionEnabled
            ? target
            : withTiming(target, { duration: duration.micro, easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1) });
    };
    return {
        style,
        onPressIn: () => { if (!disabled) moveTo(depth); },
        onPressOut: () => moveTo(0),
    };
}

/**
 * Press scale interaction
 * Press In: scale -> 0.98
 * Press Out: scale -> 1.0
 */
export function usePressScale(customDuration?: number) {
    const scale = useRef(new Animated.Value(1)).current;
    const reducedMotionEnabled = useReducedMotionPreference();

    const onPressIn = useCallback(() => {
        if (reducedMotionEnabled) {
            return;
        }

        Animated.timing(scale, {
            toValue: 0.98,
            duration: customDuration ?? duration.micro,
            easing: easing.out,
            useNativeDriver: true,
        }).start();
    }, [customDuration, reducedMotionEnabled, scale]);

    const onPressOut = useCallback(() => {
        if (reducedMotionEnabled) {
            scale.setValue(1);
            return;
        }

        Animated.timing(scale, {
            toValue: 1,
            duration: customDuration ?? duration.micro,
            easing: easing.out,
            useNativeDriver: true,
        }).start();
    }, [customDuration, reducedMotionEnabled, scale]);

    const reset = useCallback(() => {
        scale.setValue(1);
    }, [scale]);

    const animatedStyle = {
        transform: [{ scale }],
    };

    return { scale, animatedStyle, onPressIn, onPressOut, reset };
}

/**
 * Card entry animation (Subtle Fade In Up)
 * Initial: opacity=0, translateY=6
 * Final: opacity=1, translateY=0
 *
 * A entrada só começa quando a preferência de movimento é conhecida (FILA 64).
 * Antes disso, `animateIn` apenas anota o pedido, e o hook o cumpre quando a
 * resposta chega. Medido no Android em 2026-10-19, com "Remover animações": a
 * versão anterior começava a animação nativa na primeira passada, a resposta
 * `true` a interrompia com `setValue(1)`, e o retorno nativo da animação
 * interrompida chegava depois, gravando opacidade 0 por cima. O cartão ficava
 * invisível. `reset` e `animateIn` não mudam de identidade quando a preferência
 * chega, para que o efeito de quem chama não rode de novo e interrompa a
 * entrada em curso.
 */
export function useCardEnter(customDuration?: number) {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(6)).current;
    const preference = useReducedMotionPreferenceState();
    const preferenceRef = useRef(preference);
    const pendingEnter = useRef(false);

    const enter = useCallback((reducedMotionEnabled: boolean) => {
        if (reducedMotionEnabled) {
            opacity.setValue(1);
            translateY.setValue(0);
            return;
        }

        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 1,
                duration: customDuration ?? duration.ui,
                easing: easing.out,
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: 0,
                duration: customDuration ?? duration.ui,
                easing: easing.out,
                useNativeDriver: true,
            }),
        ]).start();
    }, [customDuration, opacity, translateY]);

    // Declarado antes de qualquer efeito de quem chama, então roda primeiro na
    // mesma confirmação: o `animateIn` do chamador já lê a preferência nova.
    useEffect(() => {
        preferenceRef.current = preference;
        if (preference.resolved && pendingEnter.current) {
            pendingEnter.current = false;
            enter(preference.reducedMotionEnabled);
        }
    }, [enter, preference]);

    const reset = useCallback(() => {
        pendingEnter.current = false;
        opacity.setValue(0);
        translateY.setValue(6);
    }, [opacity, translateY]);

    const animateIn = useCallback(() => {
        const { reducedMotionEnabled, resolved } = preferenceRef.current;
        if (!resolved) {
            pendingEnter.current = true;
            return;
        }
        enter(reducedMotionEnabled);
    }, [enter]);

    const animatedStyle = {
        opacity,
        transform: [{ translateY }],
    };

    return { opacity, translateY, animatedStyle, animateIn, reset };
}

/**
 * Pulso de perda — o único movimento punitivo do vocabulário.
 *
 * Incha e recolhe: `1 → 1.35 → 1`. Serve ao momento em que algo é **tirado** da
 * pessoa (hoje, uma vida no quiz), que até aqui acontecia sem sinal visual
 * nenhum — o contador simplesmente trocava.
 *
 * Por que não reusar os existentes: `useScalePop` entra de 0.98 para 1 e é
 * chegada, não perda; `useShakeError` é o vocabulário de *erro*, e errar não é
 * a mesma coisa que perder — no modo revisão erra-se sem custo. Um movimento
 * próprio é o que separa os dois eventos.
 *
 * A escala passa de 1 de propósito: encolher leria como "sumindo", e o coração
 * não some, ele esvazia. Duração `micro` na ida e `ui` na volta — a ida chama
 * atenção, a volta devolve a tela; a HIG pede movimento breve em interações que
 * se repetem, e esta se repete várias vezes por sessão.
 */
export function useLossPulse() {
    const scale = useRef(new Animated.Value(1)).current;
    const reducedMotionEnabled = useReducedMotionPreference();

    const animateIn = useCallback(() => {
        if (reducedMotionEnabled) {
            scale.setValue(1);
            return;
        }

        scale.setValue(1);
        Animated.sequence([
            Animated.timing(scale, {
                toValue: 1.35,
                duration: duration.micro,
                easing: easing.out,
                useNativeDriver: true,
            }),
            Animated.timing(scale, {
                toValue: 1,
                duration: duration.ui,
                easing: easing.out,
                useNativeDriver: true,
            }),
        ]).start();
    }, [reducedMotionEnabled, scale]);

    const animatedStyle = {
        transform: [{ scale }],
    };

    return { scale, animatedStyle, animateIn };
}

/**
 * Positional slide between two coordinates.
 *
 * Drives a single numeric value — an SVG or layout coordinate rather than a
 * transform — so it runs off the native driver on purpose. The caller keeps
 * ownership of when the slide restarts, because the trigger is usually a
 * change of scenario rather than a change of destination.
 *
 * Reduced motion is the caller's to pass: components that receive it as a
 * prop stay testable, and `settle` applies the final coordinate with no
 * animation at all.
 */
export function useSlideToPosition(startValue: number, customDuration?: number) {
    const position = useRef(new Animated.Value(startValue)).current;

    const settle = useCallback((toValue: number) => {
        position.setValue(toValue);
    }, [position]);

    const slideTo = useCallback((toValue: number, onFinished?: (finished: boolean) => void) => {
        position.setValue(startValue);
        const animation = Animated.timing(position, {
            toValue,
            duration: customDuration ?? duration.ui,
            easing: easing.out,
            useNativeDriver: false,
        });
        animation.start(({ finished }) => onFinished?.(finished));
        return () => animation.stop();
    }, [customDuration, position, startValue]);

    return { position, slideTo, settle };
}

export const createFadeInUp = useFadeInUp;
export const createScalePop = useScalePop;
export const createShakeError = useShakeError;
export const createPressScale = usePressScale;
export const createCardEnter = useCardEnter;
export const createLossPulse = useLossPulse;
export const MotionView = Reanimated.View;
export const MotionPressable = Reanimated.createAnimatedComponent(Pressable);
export const MotionSvgGroup = Reanimated.createAnimatedComponent(G);
export const MotionSvgPath = Reanimated.createAnimatedComponent(Path);

/**
 * Cunhagem: uma única mola, apenas quando a tentativa realmente ganhou estrelas.
 * `durationMs` vem do mapa de retorno na conclusão rica (F3); a base usa 300.
 */
export function useMedalMint(earned: boolean, durationMs = 300) {
    const { reducedMotionEnabled, resolved } = useReducedMotionPreferenceState();
    const played = useRef(false);
    // O estado final já existe no primeiro quadro, inclusive antes da preferência.
    const scale = useSharedValue(1);

    useEffect(() => {
        if (!resolved || reducedMotionEnabled || !earned) {
            scale.value = 1;
            return;
        }
        if (played.current) return;
        played.current = true;
        scale.value = 0.82;
        scale.value = withSpring(1, { duration: durationMs, dampingRatio: 0.7 });
        return () => { cancelAnimation(scale); };
    }, [durationMs, earned, reducedMotionEnabled, resolved, scale]);

    return useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
}

/** Queda e assentamento breve; sem mola e sem prêmio nas estrelas vazias. */
export function useResultStar(earned: boolean, index: number) {
    const { reducedMotionEnabled, resolved } = useReducedMotionPreferenceState();
    const played = useRef(false);
    const progress = useSharedValue(1);

    useEffect(() => {
        if (!resolved || reducedMotionEnabled || !earned) {
            progress.value = 1;
            return;
        }
        if (played.current) return;
        played.current = true;
        progress.value = 0;
        progress.value = withDelay(index * 60, withTiming(1, {
            duration: duration.ui,
            easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
        }));
        return () => { cancelAnimation(progress); };
    }, [earned, index, progress, reducedMotionEnabled, resolved]);

    return useAnimatedStyle(() => ({
        transform: [
            { translateY: -12 * (1 - progress.value) },
            { scale: 0.8 + 0.2 * progress.value },
        ],
    }));
}

// ============================================================================
// REANIMATED HELPERS — mounted, lightweight status glyphs
// ============================================================================

/**
 * Celebra uma alteração positiva pontual sem transformar um estado estático em
 * uma animação contínua. Usado pelo XP do HUD quando o valor aumenta.
 */
export function useEventCelebrationScale(value: number) {
    const reducedMotionEnabled = useReducedMotionPreference();
    const scale = useSharedValue(1);
    const rayOpacity = useSharedValue(0);
    const rayScale = useSharedValue(0.4);
    const previous = useRef(value);

    useEffect(() => {
        const increased = value > previous.current;
        previous.current = value;

        if (!increased || reducedMotionEnabled) {
            scale.value = 1;
            rayOpacity.value = 0;
            rayScale.value = reducedMotionEnabled ? 1 : 0.4;
            return;
        }

        const dormantMs = duration.celebrate * 0.55;
        const rayRiseMs = duration.celebrate * 0.15;
        const rayFadeMs = duration.celebrate * 0.3;
        const burstRiseMs = duration.celebrate * 0.07;
        const burstSettleMs = duration.celebrate * 0.38;

        scale.value = withDelay(dormantMs, withSequence(
            withTiming(1.35, {
                duration: burstRiseMs,
                easing: ReanimatedEasing.bezier(0.34, 1.56, 0.64, 1),
            }),
            withTiming(1, {
                duration: burstSettleMs,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
        ));
        rayOpacity.value = withDelay(dormantMs, withSequence(
            withTiming(0.9, {
                duration: rayRiseMs,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
            withTiming(0, {
                duration: rayFadeMs,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
        ));
        rayScale.value = withDelay(dormantMs, withSequence(
            withTiming(1, {
                duration: rayRiseMs,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
            withTiming(1.5, {
                duration: rayFadeMs,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
        ));
    }, [rayOpacity, rayScale, reducedMotionEnabled, scale, value]);

    const animatedProps = useAnimatedProps(() => ({
        scale: scale.value,
        originX: 26,
        originY: 26,
    }));
    const rayAnimatedProps = useAnimatedProps(() => ({
        opacity: rayOpacity.value,
        scale: rayScale.value,
        originX: 26,
        originY: 26,
    }));

    return { animatedProps, rayAnimatedProps };
}

/**
 * Encena a perda dentro do próprio SVG: impacto, rachadura seca e drenagem.
 * O estado final sempre é o `filled` recebido; movimento reduzido salta direto
 * para ele, sem deixar a rachadura visível.
 */
export function useHeartLossAnimation(filled: boolean, losing: boolean) {
    const reducedMotionEnabled = useReducedMotionPreference();
    const scale = useSharedValue(1);
    const drain = useSharedValue(filled ? 0 : 1);
    const crackOpacity = useSharedValue(0);

    useEffect(() => {
        scale.value = 1;
        crackOpacity.value = 0;

        if (reducedMotionEnabled || !losing || filled) {
            drain.value = filled ? 0 : 1;
            return;
        }

        const impactDelayMs = duration.ui * 0.4;
        const impactRiseMs = duration.ui * 0.08;
        const impactDropMs = duration.ui * 0.12;
        const impactSettleMs = duration.ui * 0.4;
        const crackDelayMs = duration.ui * 0.6;
        const drainDelayMs = duration.ui * 0.52;
        const drainMs = duration.ui * 0.18;

        drain.value = 0;
        scale.value = withDelay(impactDelayMs, withSequence(
            withTiming(1.18, {
                duration: impactRiseMs,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
            withTiming(0.9, {
                duration: impactDropMs,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
            withTiming(1, {
                duration: impactSettleMs,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
        ));
        crackOpacity.value = withDelay(
            crackDelayMs,
            withTiming(1, { duration: 0 }),
        );
        drain.value = withDelay(
            drainDelayMs,
            withTiming(1, {
                duration: drainMs,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
        );
    }, [crackOpacity, drain, filled, losing, reducedMotionEnabled, scale]);

    const groupAnimatedProps = useAnimatedProps(() => ({
        scale: scale.value,
        originX: 26,
        originY: 28.6,
    }));
    const fillAnimatedProps = useAnimatedProps(() => ({
        fill: interpolateColor(
            drain.value,
            [0, 1],
            // Parte do vermelho do desenho de três tons, que some na perda: com
            // outro vermelho, o instante 0 dava um salto de cor e a borda
            // antialiased do desenho deixava uma franja do de baixo.
            [hudIconTones.heart.face, galaxyColors.heartEmpty],
        ),
    }));
    const crackAnimatedProps = useAnimatedProps(() => ({ opacity: crackOpacity.value }));

    return { groupAnimatedProps, fillAnimatedProps, crackAnimatedProps };
}

/**
 * Mantém um indicador de estado vivo com uma respiração discreta. Sob reduced
 * motion, ou com a tela fora de foco, devolve imediatamente a escala estática
 * e legível: o laço infinito numa tela escondida só gasta CPU (FILA, 33).
 */
export function useBreathingScale() {
    const reducedMotionEnabled = useReducedMotionPreference();
    const focused = useScreenFocused();
    const still = reducedMotionEnabled || !focused;
    const scale = useSharedValue(1);

    useEffect(() => {
        if (still) {
            scale.value = 1;
            return;
        }

        scale.value = withRepeat(
            withSequence(
                withTiming(1.08, {
                    duration: 800,
                    easing: ReanimatedEasing.inOut(ReanimatedEasing.ease),
                }),
                withTiming(1, {
                    duration: 800,
                    easing: ReanimatedEasing.inOut(ReanimatedEasing.ease),
                }),
            ),
            -1,
            false,
        );
    }, [still, scale]);

    const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

    return { animatedStyle };
}

/** Um pulso do anel da próxima medalha, de ponta a ponta. */
export const MEDAL_PULSE_MS = 1600;
const MEDAL_PULSE_SCALE_TO = 1.18;
const MEDAL_PULSE_OPACITY_FROM = 0.5;

/**
 * O anel que pulsa em volta da medalha da próxima aula: sai do tamanho da face
 * (escala 1, opacidade 0,5) e cresce até 1,18 enquanto some, em 1,6 s, sem fim.
 *
 * Parado e invisível com "reduzir movimento", com `enabled` falso e com a tela
 * fora de foco: o laço infinito numa tela escondida só gasta CPU (FILA, 33).
 * O anel continua sendo decoração; quem diz "próximo passo" é o rótulo.
 */
export function useMedalPulse(enabled: boolean) {
    const reducedMotionEnabled = useReducedMotionPreference();
    const focused = useScreenFocused();
    const running = enabled && !reducedMotionEnabled && focused;
    const scale = useSharedValue(1);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (!running) {
            cancelAnimation(scale);
            cancelAnimation(opacity);
            scale.value = 1;
            opacity.value = 0;
            return undefined;
        }

        scale.value = 1;
        opacity.value = MEDAL_PULSE_OPACITY_FROM;
        scale.value = withRepeat(
            withTiming(MEDAL_PULSE_SCALE_TO, {
                duration: MEDAL_PULSE_MS,
                easing: ReanimatedEasing.out(ReanimatedEasing.quad),
            }),
            -1,
            false,
        );
        opacity.value = withRepeat(
            withTiming(0, {
                duration: MEDAL_PULSE_MS,
                easing: ReanimatedEasing.out(ReanimatedEasing.quad),
            }),
            -1,
            false,
        );
        return () => {
            cancelAnimation(scale);
            cancelAnimation(opacity);
        };
    }, [running, scale, opacity]);

    return useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ scale: scale.value }],
    }));
}

/**
 * O quadro corrente de um Lottie em laço, para o `<Skottie frame>` do Skia.
 *
 * Um relógio anda de 0 a `totalFrames` em tempo linear (a curva de cada
 * movimento mora no próprio JSON), e o quadro é o relógio somado ao de pose,
 * módulo o total: o laço começa exatamente na imagem que estava parada, e o
 * fim de um ciclo encosta no começo do seguinte sem costura.
 *
 * Fica parado no quadro de pose quando `playing` é falso, quando a pessoa
 * pediu menos movimento e enquanto essa preferência ainda não respondeu (um
 * laço é agendamento; ver `useReducedMotionPreferenceState`). Fora de foco, o
 * laço pausa onde está e retoma dali ao voltar o foco: animação infinita numa
 * tela escondida só gasta CPU (FILA, 33).
 */
export function useLottieFrameLoop({
    totalFrames,
    fps,
    posterFrame,
    playing,
}: {
    /** Quadros do laço (`duration() * fps()` da animação). */
    totalFrames: number;
    fps: number;
    /** O quadro de pose, de onde o laço parte e onde fica parado. */
    posterFrame: number;
    /** O chamador quer o laço (estado desbloqueado). */
    playing: boolean;
}): DerivedValue<number> {
    const motion = useReducedMotionPreferenceState();
    const focused = useScreenFocused();
    const reduced = motion.reducedMotionEnabled || !motion.resolved;
    const valid = totalFrames > 0 && fps > 0;
    const still = !playing || reduced || !valid;
    const running = !still && focused;
    const clock = useSharedValue(0);

    useEffect(() => {
        if (still) {
            cancelAnimation(clock);
            clock.value = 0;
            return undefined;
        }
        if (!running) {
            cancelAnimation(clock);
            return undefined;
        }
        const cycleMs = (totalFrames / fps) * 1000;
        const from = clock.value % totalFrames;
        clock.value = from;
        clock.value = withSequence(
            withTiming(totalFrames, {
                duration: ((totalFrames - from) / totalFrames) * cycleMs,
                easing: ReanimatedEasing.linear,
            }),
            withRepeat(
                withSequence(
                    withTiming(0, { duration: 0 }),
                    withTiming(totalFrames, { duration: cycleMs, easing: ReanimatedEasing.linear }),
                ),
                -1,
                false,
            ),
        );
        return () => cancelAnimation(clock);
    }, [still, running, clock, fps, totalFrames]);

    return useDerivedValue(() => (valid ? (posterFrame + clock.value) % totalFrames : posterFrame));
}

// ============================================================================
// O MOMENTO DO PIXEL NA TRILHA (spec 2026-10-21, seção 4)
// ============================================================================

/** O trecho até a próxima acende. */
const TRAIL_MOMENT_SEGMENT_MS = 300;
/** O Pixel percorre o caminho e para ao lado da medalha. */
const TRAIL_MOMENT_PIXEL_MS = 450;
/** A medalha cresce até 1,08 e volta: a ida chama atenção, a volta assenta. */
const TRAIL_MOMENT_MEDAL_RISE_MS = duration.micro;
const TRAIL_MOMENT_MEDAL_SETTLE_MS = duration.ui;
const TRAIL_MOMENT_MEDAL_PEAK = 1.08;
/** O botão entra. */
const TRAIL_MOMENT_CTA_MS = 250;
/** Quanto o botão sobe ao entrar. */
const TRAIL_MOMENT_CTA_RISE = 8;
/** Do começo do trecho ao fim da entrada do botão. */
export const TRAIL_MOMENT_MS = TRAIL_MOMENT_SEGMENT_MS + TRAIL_MOMENT_PIXEL_MS
    + TRAIL_MOMENT_MEDAL_RISE_MS + TRAIL_MOMENT_MEDAL_SETTLE_MS + TRAIL_MOMENT_CTA_MS;

/**
 * O caminho do Pixel, em amostras: em cada fração `progress` (de 0 a 1, pelo
 * comprimento do caminho), o deslocamento `x`/`y` do Pixel em relação ao lugar
 * onde ele descansa. A última amostra é sempre `(0, 0)`.
 */
export type TrailMomentRoute = {
    progress: number[];
    x: number[];
    y: number[];
    /** O Pixel aparece no começo do caminho, em vez de já estar ali. */
    fadeIn?: boolean;
};

/**
 * O momento em que o Pixel percorre a trilha até a próxima aula, em sequência:
 * o trecho acende em 300 ms, o Pixel anda pelo caminho até o lado da medalha
 * em 450 ms, a medalha cresce de 1 a 1,08 e volta, e o botão entra em 250 ms.
 *
 * Fora do momento, e com "reduzir movimento", tudo fica no estado final desde o
 * primeiro quadro: o trecho aceso, o Pixel no lugar, a medalha em 1 e o botão
 * à vista. Com "reduzir movimento" o momento acaba na hora (`onFinished`).
 * Enquanto a preferência não respondeu, o momento espera, no estado final.
 *
 * `ready` espera as medidas nativas da origem e do destino; a virtualização
 * não gasta a duração antes de montar a cabeça. A rota é congelada na partida.
 * `holding` cobre o quadro antes da partida. Um estilo animado só chega à
 * vista no quadro seguinte à troca dos valores: quem desenha esconde essas
 * camadas, com estilo comum, enquanto `holding` for verdadeiro. E enquanto
 * espera, os valores já estão no começo, e não no fim: tirar o `held` pode
 * chegar à tela antes do reinício no thread de UI, e um fim guardado ali
 * aparecia por um quadro (medido no AVD em 2026-10-23). `momentKey` recomeça o momento quando outro
 * começa sem o anterior ter acabado.
 *
 * O trecho é um estilo (opacidade da camada acesa sobre a apagada), e não
 * propriedades do traçado: o desenho do pontilhado fica em `JourneyPathSegment`
 * e a camada acesa é o mesmo desenho, percorrido, por cima. São dois estilos do
 * mesmo valor, um para cada parte do trecho (`outgoing` na linha de cima,
 * `incoming` na de baixo): cada vista animada tem o seu.
 */
export function useTrailMomentStyles(
    playing: boolean,
    {
        route,
        onFinished,
        momentKey,
        ready = true,
    }: { route?: TrailMomentRoute; onFinished?: () => void; momentKey?: string; ready?: boolean } = {},
) {
    const preference = useReducedMotionPreferenceState();
    const wantsMotion = playing && preference.resolved && !preference.reducedMotionEnabled;
    const animate = wantsMotion && ready;
    const [activeRoute, setActiveRoute] = useState<TrailMomentRoute | undefined>(undefined);
    const routeRef = useRef(route);
    useEffect(() => { routeRef.current = route; }, [route]);
    const [startedKey, setStartedKey] = useState<string | undefined>(undefined);
    const runKey = momentKey ?? 'moment';
    const finishAtOnce = playing && preference.resolved && preference.reducedMotionEnabled;
    const segment = useSharedValue(1);
    const travel = useSharedValue(1);
    const medal = useSharedValue(1);
    const cta = useSharedValue(1);
    const onFinishedRef = useRef(onFinished);

    useEffect(() => {
        onFinishedRef.current = onFinished;
    }, [onFinished]);

    useEffect(() => {
        const settle = () => {
            cancelAnimation(segment);
            cancelAnimation(travel);
            cancelAnimation(medal);
            cancelAnimation(cta);
            segment.value = 1;
            travel.value = 1;
            medal.value = 1;
            cta.value = 1;
        };

        if (!animate) {
            setStartedKey(undefined);
            setActiveRoute(undefined);
            if (wantsMotion) {
                // Esperando a medição, escondido: as camadas já guardam o
                // começo. Tirar o `held` chega à tela antes do reinício no
                // thread de UI, e um fim guardado aqui aparecia por um quadro
                // (medido no AVD em 2026-10-23).
                cancelAnimation(segment);
                cancelAnimation(travel);
                cancelAnimation(medal);
                cancelAnimation(cta);
                segment.value = 0;
                travel.value = 0;
                medal.value = 1;
                cta.value = 0;
                return undefined;
            }
            settle();
            if (finishAtOnce) onFinishedRef.current?.();
            return undefined;
        }

        const pixelAt = TRAIL_MOMENT_SEGMENT_MS;
        const medalAt = pixelAt + TRAIL_MOMENT_PIXEL_MS;
        const ctaAt = medalAt + TRAIL_MOMENT_MEDAL_RISE_MS + TRAIL_MOMENT_MEDAL_SETTLE_MS;

        // A geometria fica fixa após a medição do destino virtualizado.
        setActiveRoute(routeRef.current);
        segment.value = 0;
        travel.value = 0;
        medal.value = 1;
        cta.value = 0;
        segment.value = withTiming(1, {
            duration: TRAIL_MOMENT_SEGMENT_MS,
            easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
        });
        travel.value = withDelay(pixelAt, withTiming(1, {
            duration: TRAIL_MOMENT_PIXEL_MS,
            easing: ReanimatedEasing.inOut(ReanimatedEasing.cubic),
        }));
        medal.value = withDelay(medalAt, withSequence(
            withTiming(TRAIL_MOMENT_MEDAL_PEAK, {
                duration: TRAIL_MOMENT_MEDAL_RISE_MS,
                easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
            }),
            withTiming(1, {
                duration: TRAIL_MOMENT_MEDAL_SETTLE_MS,
                easing: ReanimatedEasing.inOut(ReanimatedEasing.quad),
            }),
        ));
        cta.value = withDelay(ctaAt, withTiming(1, {
            duration: TRAIL_MOMENT_CTA_MS,
            easing: ReanimatedEasing.bezier(0.22, 1, 0.36, 1),
        }));
        setStartedKey(runKey);
        // O fim é contado no relógio do JS, e não no retorno da animação: quem
        // ouve é a tela, e ela precisa saber mesmo que a linha saia da janela
        // virtualizada no meio do caminho.
        const timer = setTimeout(() => onFinishedRef.current?.(), TRAIL_MOMENT_MS);
        return () => {
            clearTimeout(timer);
            settle();
        };
    }, [animate, finishAtOnce, wantsMotion, runKey, segment, travel, medal, cta]);

    const outgoing = useAnimatedStyle(() => ({ opacity: segment.value }));
    const incoming = useAnimatedStyle(() => ({ opacity: segment.value }));
    const pixel = useAnimatedStyle(() => {
        const t = travel.value;
        if (!activeRoute || activeRoute.progress.length < 2) {
            // Sem rota, só o fim tem lugar: o ponto de descanso ao lado da medalha.
            return { opacity: t >= 1 ? 1 : 0, transform: [{ translateX: 0 }, { translateY: 0 }] };
        }
        return {
            opacity: activeRoute.fadeIn ? interpolate(t, [0, 0.15], [0, 1], Extrapolation.CLAMP) : 1,
            transform: [
                { translateX: interpolate(t, activeRoute.progress, activeRoute.x, Extrapolation.CLAMP) },
                { translateY: interpolate(t, activeRoute.progress, activeRoute.y, Extrapolation.CLAMP) },
            ],
        };
    });
    const medalStyle = useAnimatedStyle(() => ({ transform: [{ scale: medal.value }] }));
    const ctaStyle = useAnimatedStyle(() => ({
        opacity: cta.value,
        transform: [{ translateY: (1 - cta.value) * TRAIL_MOMENT_CTA_RISE }],
    }));

    return {
        segment: { outgoing, incoming },
        pixel,
        medal: medalStyle,
        cta: ctaStyle,
        holding: wantsMotion && (!ready || startedKey !== runKey),
    };
}

// ============================================================================
// LAÇOS DOS DIAGRAMAS EM CÓDIGO (ui/diagrams)
// ============================================================================

/**
 * Relógio linear de 0 a 1, em `periodMs`, para os laços dos diagramas. Parado
 * (em 0) com "reduzir movimento", enquanto a preferência não responde, sem
 * `periodMs` e quando `playing` é falso; pausa fora de foco, como
 * `useLottieFrameLoop`.
 */
export function useLoopProgress(periodMs: number | undefined, playing: boolean): SharedValue<number> {
    const motion = useReducedMotionPreferenceState();
    const focused = useScreenFocused();
    const reduced = motion.reducedMotionEnabled || !motion.resolved;
    const period = periodMs ?? 0;
    const still = !playing || reduced || !(period > 0);
    const running = !still && focused;
    const clock = useSharedValue(0);

    useEffect(() => {
        if (still) {
            cancelAnimation(clock);
            clock.value = 0;
            return undefined;
        }
        if (!running) {
            cancelAnimation(clock);
            return undefined;
        }
        const from = clock.value % 1;
        clock.value = from;
        clock.value = withSequence(
            withTiming(1, { duration: (1 - from) * period, easing: ReanimatedEasing.linear }),
            withRepeat(
                withSequence(
                    withTiming(0, { duration: 0 }),
                    withTiming(1, { duration: period, easing: ReanimatedEasing.linear }),
                ),
                -1,
                false,
            ),
        );
        return () => cancelAnimation(clock);
    }, [still, running, clock, period]);

    return clock;
}

/** O trecho do vídeo que a etapa percorre, em ms. `play` muda a cada pedido de tocar; `null` deixa o vídeo parado em `toMs`. */
export type VideoStep = { fromMs: number; toMs: number; play: number | null };

/**
 * Toca um trecho do vídeo mudo da animação explicativa e para. `ready` é falso
 * enquanto o vídeo não abriu (e para sempre, se não abrir). `moving` cai quando o
 * trecho acaba: quem chama mostra então o quadro parado da pausa.
 * O relógio é o do `useVideo`, que anda à parte do tocador nativo; por isso `toMs`
 * fica dentro da pausa, onde nada se move, e não no primeiro quadro dela.
 */
export function useStepVideo(source: string | null, { fromMs, toMs, play }: VideoStep) {
    const paused = useSharedValue(true);
    const seek = useSharedValue<number | null>(null);
    const stopAt = useSharedValue(0);
    const playing = useSharedValue<number | null>(null);
    const [stopped, setStopped] = useState<number | null>(null);
    const { currentFrame, currentTime, duration: videoMs } = useVideo(source, { paused, seek, looping: false, volume: 0 });
    const ready = videoMs > 0;

    useEffect(() => {
        if (!ready) return undefined;
        // Sem tocar, o tocador espera na pausa mostrada: o próximo trecho não começa por um quadro de outra etapa.
        seek.value = play === null ? toMs : fromMs;
        if (play === null) return undefined;
        currentFrame.value = null;
        currentTime.value = fromMs;
        stopAt.value = toMs;
        playing.value = play;
        paused.value = false;
        return () => { paused.value = true; };
    }, [ready, fromMs, toMs, play, currentFrame, currentTime, paused, playing, seek, stopAt]);

    useAnimatedReaction(
        () => !paused.value && currentTime.value >= stopAt.value,
        (reached) => {
            if (!reached) return;
            paused.value = true;
            runOnJS(setStopped)(playing.value);
        },
    );

    return { frame: currentFrame, moving: ready && play !== null && stopped !== play };
}

/**
 * Uma camada de diagrama com movimento (um `SvgXml` por camada, desenhado com
 * `layerFrameSvg`) movida pelo relógio. A view tem folga de uma largura e uma
 * altura de cada lado, para o giro não perder o que sai do quadro; a moldura
 * corta o excesso. Origem e translação saem em porcentagem dessa view ampliada.
 * A origem vai em lista: na forma de texto o React Native só lê porcentagem inteira,
 * e "36.04%" jogava o giro e a escala para fora do quadro (visto em 2026-12-23).
 */
export function DiagramLayerMotion({
    motion,
    progress,
    width,
    height,
    children,
}: {
    motion: DiagramLayer['motion'];
    progress: SharedValue<number>;
    width: number;
    height: number;
    children: ReactNode;
}) {
    const origin = layerOrigin(motion, width, height);
    const style = useAnimatedStyle(() => {
        const s = layerStyleAt(motion, progress.value, width, height);
        return {
            opacity: s.opacity,
            transform: [
                { translateX: `${s.translateXPercent}%` },
                { translateY: `${s.translateYPercent}%` },
                { rotate: `${s.rotateDeg}deg` },
                { scale: s.scale },
            ],
        };
    });
    return createElement(
        Reanimated.View,
        {
            pointerEvents: 'none',
            style: [
                { position: 'absolute', left: '-100%', top: '-100%', width: '300%', height: '300%', transformOrigin: [`${origin.x}%`, `${origin.y}%`, 0] },
                style,
            ],
        },
        children,
    );
}
