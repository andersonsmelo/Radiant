import { Platform, Settings } from 'react-native';
import { AppConfig } from '../config';
import { resolveLocale, type AppLocale } from './catalog';

/**
 * Argumento de lançamento que fixa o idioma do app em sessões E2E sem alterar o
 * idioma do simulador (mesma mecânica de `radiantReduceMotion` em
 * `motionLaunchArgument.ts`, via domínio de argumentos do `NSUserDefaults` no iOS).
 *
 * Roteiros pt-BR com seletores por texto passam `radiantLocale: 'pt-BR'`; o
 * roteiro piloto em inglês passa `radiantLocale: 'en-US'`; `'es'` só vale com
 * `ENABLE_SPANISH` ligada. Em uso normal sem
 * argumento, retorna `null` e o app segue `expo-localization`.
 */
export const LOCALE_LAUNCH_ARGUMENT = 'radiantLocale';

export function readLocaleLaunchArgument(): AppLocale | null {
  if (Platform.OS !== 'ios') return null;

  try {
    const raw = Settings.get(LOCALE_LAUNCH_ARGUMENT);
    if (typeof raw !== 'string') return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const language = trimmed.split(/[-_]/, 1)[0].toLowerCase();
    if (language !== 'pt' && language !== 'en' && !(language === 'es' && AppConfig.ENABLE_SPANISH)) return null;
    return resolveLocale([{ languageTag: trimmed }], AppConfig.ENABLE_SPANISH);
  } catch {
    return null;
  }
}
