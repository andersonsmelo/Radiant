import { renderHook } from '@testing-library/react-native';

import {
  useReducedMotionPreferenceState,
  type ReducedMotionPreference,
} from '../accessibility/useReducedMotionPreference';
import { useLoopProgress, useStepProgress } from '../motion';

jest.mock('../accessibility/useReducedMotionPreference', () => ({
  useReducedMotionPreferenceState: jest.fn(),
}));
jest.mock('react-native-reanimated', () => {
  const actual = jest.requireActual('react-native-reanimated');
  return { ...actual, withTiming: jest.fn(actual.withTiming), withRepeat: jest.fn(actual.withRepeat) };
});

// R4 do visual:qa: o módulo do Reanimated só é importado em ui/motion.ts.
const { withRepeat, withTiming } = jest.requireMock('react-native-reanimated');
const setPreference = (value: ReducedMotionPreference) =>
  (useReducedMotionPreferenceState as jest.Mock).mockReturnValue(value);
const started = () => (withTiming as jest.Mock).mock.calls.length + (withRepeat as jest.Mock).mock.calls.length > 0;

describe('useLoopProgress', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    setPreference({ reducedMotionEnabled: false, resolved: true });
  });

  it('movimento liberado inicia o relógio', () => {
    renderHook(() => useLoopProgress(3000, true));
    expect(started()).toBe(true);
  });

  it('movimento reduzido não inicia o relógio', () => {
    setPreference({ reducedMotionEnabled: true, resolved: true });
    renderHook(() => useLoopProgress(3000, true));
    expect(started()).toBe(false);
  });

  it('preferência não resolvida não inicia o relógio', () => {
    setPreference({ reducedMotionEnabled: false, resolved: false });
    renderHook(() => useLoopProgress(3000, true));
    expect(started()).toBe(false);
  });

  it('playing falso não inicia o relógio', () => {
    renderHook(() => useLoopProgress(3000, false));
    expect(started()).toBe(false);
  });

  it('sem periodMs não inicia o relógio', () => {
    renderHook(() => useLoopProgress(undefined, true));
    expect(started()).toBe(false);
  });
});

describe('useStepProgress', () => {
  const targets = () => (withTiming as jest.Mock).mock.calls.map(([to]) => to);
  beforeEach(() => {
    jest.clearAllMocks();
    setPreference({ reducedMotionEnabled: false, resolved: true });
  });

  it('percorre o passo uma vez, sem laço, e de novo quando `play` muda', () => {
    const hook = renderHook(({ play }: { play: number }) => useStepProgress({ from: 0.25, to: 0.5, play }), { initialProps: { play: 0 } });
    expect(targets()).toEqual([0.5]);
    hook.rerender({ play: 0 });
    expect(targets()).toEqual([0.5]);
    hook.rerender({ play: 1 });
    expect(targets()).toEqual([0.5, 0.5]);
    expect(withRepeat).not.toHaveBeenCalled();
  });

  it('com movimento reduzido vai direto ao fim do passo, sem animar', () => {
    setPreference({ reducedMotionEnabled: true, resolved: true });
    const { result } = renderHook(() => useStepProgress({ from: 0.25, to: 0.5 }));
    expect(started()).toBe(false);
    expect(result.current.value).toBe(0.5);
  });

  it('sem passo, ou com a preferência por resolver, não inicia o relógio', () => {
    renderHook(() => useStepProgress(undefined));
    setPreference({ reducedMotionEnabled: false, resolved: false });
    renderHook(() => useStepProgress({ from: 0, to: 1 }));
    expect(started()).toBe(false);
  });
});
