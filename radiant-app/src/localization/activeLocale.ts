import { copyFor, defaultLocale, type AppLocale } from './catalog';

let activeLocale: AppLocale = defaultLocale;

export function getActiveLocale(): AppLocale {
    return activeLocale;
}

/** O catálogo do idioma ativo, para módulos fora da árvore React. Chame na hora de usar, nunca no topo do módulo. */
export function activeCopy() {
    return copyFor(activeLocale);
}

export function setActiveLocale(locale: AppLocale): void {
    activeLocale = locale;
}

export function resetActiveLocale(): void {
    activeLocale = defaultLocale;
}
