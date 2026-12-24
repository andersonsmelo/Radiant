import { act, renderHook } from '@testing-library/react-native';
import { useVideo } from '@shopify/react-native-skia';

import { useStepVideo, type VideoStep } from './motion';

// R4 do visual:qa: o módulo do Reanimated só é importado em ui/motion.ts.
const { makeMutable } = jest.requireActual('react-native-reanimated');
type Shared<T> = { value: T };

const video = { currentFrame: makeMutable(null) as Shared<unknown>, currentTime: makeMutable(0) as Shared<number>, duration: 10400 };
const options = () => (useVideo as jest.Mock).mock.lastCall[1] as { paused: Shared<boolean>; seek: Shared<number | null>; looping: boolean; volume: number };
const mount = (step: VideoStep) => renderHook((props: VideoStep) => useStepVideo('file:///v.mp4', props), { initialProps: step });
/** O vídeo chega a `ms`: o que o quadro a quadro do `useVideo` faz no aparelho. */
const reach = (ms: number) => act(() => { video.currentTime.value = ms; jest.advanceTimersByTime(50); });

describe('useStepVideo', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    video.duration = 10400;
    video.currentTime.value = 0;
    video.currentFrame.value = null;
    (useVideo as jest.Mock).mockReset().mockImplementation(() => video);
  });
  afterEach(() => jest.useRealTimers());

  it('vai ao começo do trecho, toca sem laço e sem som, e para dentro da pausa', () => {
    video.currentFrame.value = 'quadro velho';
    const { result } = mount({ fromMs: 2367, toMs: 4600, play: 1 });
    expect(options()).toMatchObject({ looping: false, volume: 0 });
    expect([options().seek.value, video.currentTime.value, options().paused.value, video.currentFrame.value]).toEqual([2367, 2367, false, null]);
    reach(4599);
    expect([options().paused.value, result.current.moving]).toEqual([false, true]);
    reach(4600);
    expect([options().paused.value, result.current.moving]).toEqual([true, false]);
  });

  it('repetir toca o mesmo trecho de novo', () => {
    const { result, rerender } = mount({ fromMs: 0, toMs: 2067, play: 0 });
    reach(2070);
    expect(result.current.moving).toBe(false);
    rerender({ fromMs: 0, toMs: 2067, play: 1 });
    expect([options().seek.value, options().paused.value, result.current.moving]).toEqual([0, false, true]);
  });

  it('voltar não toca, interrompe o que tocava e deixa o vídeo esperando na pausa mostrada', () => {
    const { result, rerender } = mount({ fromMs: 2367, toMs: 4600, play: 1 });
    rerender({ fromMs: 0, toMs: 2067, play: null });
    expect([options().seek.value, options().paused.value, result.current.moving]).toEqual([2067, true, false]);
  });

  it('vídeo que ainda não abriu não toca nem conta como tocando; quando abre, toca', () => {
    video.duration = 0;
    const { result, rerender } = mount({ fromMs: 0, toMs: 2067, play: 0 });
    expect([options().paused.value, result.current.moving]).toEqual([true, false]);
    video.duration = 10400;
    rerender({ fromMs: 0, toMs: 2067, play: 0 });
    expect([options().paused.value, result.current.moving]).toEqual([false, true]);
  });
});
