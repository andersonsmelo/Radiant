import React, { createContext, useContext } from 'react';
import { getLocales, useLocales } from 'expo-localization';
import { copyFor, defaultLocale, resolveLocale } from './catalog';

export const AppLocaleContext = createContext(defaultLocale);

export function LocalizationProvider({ children }: React.PropsWithChildren) {
    const locales = useLocales();
    return <AppLocaleContext.Provider value={resolveLocale(locales ?? [])}>{children}</AppLocaleContext.Provider>;
}

export function useLocale() {
    return useContext(AppLocaleContext);
}

export function useCopy() {
    return copyFor(useLocale());
}

export function readSystemLocale() {
    return resolveLocale(getLocales() ?? []);
}
