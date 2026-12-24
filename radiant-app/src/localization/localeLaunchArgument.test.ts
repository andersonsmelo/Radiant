jest.mock('react-native', () => ({
  Platform: { OS: 'ios' },
  Settings: { get: jest.fn() },
}));

import { Platform, Settings } from 'react-native';
import { AppConfig } from '../config';
import { LOCALE_LAUNCH_ARGUMENT, readLocaleLaunchArgument } from './localeLaunchArgument';

const settingsGet = Settings.get as jest.Mock;

describe('readLocaleLaunchArgument', () => {
  beforeEach(() => {
    (Platform as { OS: string }).OS = 'ios';
    settingsGet.mockReset();
  });

  test('returns en-US when launched with radiantLocale=en-US on iOS', () => {
    settingsGet.mockReturnValue('en-US');
    expect(readLocaleLaunchArgument()).toBe('en-US');
    expect(settingsGet).toHaveBeenCalledWith(LOCALE_LAUNCH_ARGUMENT);
  });

  test('returns pt-BR when launched with radiantLocale=pt-BR on iOS', () => {
    settingsGet.mockReturnValue('pt-BR');
    expect(readLocaleLaunchArgument()).toBe('pt-BR');
  });

  test('returns null when missing, empty, or unsupported', () => {
    settingsGet.mockReturnValue(undefined);
    expect(readLocaleLaunchArgument()).toBeNull();
    settingsGet.mockReturnValue('   ');
    expect(readLocaleLaunchArgument()).toBeNull();
    settingsGet.mockReturnValue('fr-FR');
    expect(readLocaleLaunchArgument()).toBeNull();
  });

  test('returns es only while ENABLE_SPANISH is on', () => {
    settingsGet.mockReturnValue('es');
    expect(readLocaleLaunchArgument()).toBeNull();
    const flag = jest.replaceProperty(AppConfig, 'ENABLE_SPANISH', true);
    expect(readLocaleLaunchArgument()).toBe('es');
    flag.restore();
    expect(readLocaleLaunchArgument()).toBeNull();
  });

  test('returns null on non-iOS platforms and when Settings.get throws', () => {
    (Platform as { OS: string }).OS = 'android';
    settingsGet.mockReturnValue('en-US');
    expect(readLocaleLaunchArgument()).toBeNull();

    (Platform as { OS: string }).OS = 'ios';
    settingsGet.mockImplementation(() => {
      throw new Error('native settings unavailable');
    });
    expect(readLocaleLaunchArgument()).toBeNull();
  });
});
