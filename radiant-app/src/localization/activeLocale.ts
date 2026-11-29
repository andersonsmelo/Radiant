import { defaultLocale, type AppLocale } from './catalog';

let activeLocale: AppLocale = defaultLocale;

export function getActiveLocale(): AppLocale {
    return activeLocale;
}

export function setActiveLocale(locale: AppLocale): void {
    activeLocale = locale;
}

export function resetActiveLocale(): void {
    activeLocale = defaultLocale;
}
