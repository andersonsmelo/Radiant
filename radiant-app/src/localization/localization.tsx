import React, { createContext, useContext, useMemo } from 'react';
import { copyFor, defaultLocale, resolveLocale } from './catalog';

export const AppLocaleContext = createContext(defaultLocale);

export function LocalizationProvider({
    children,
    locales,
}: React.PropsWithChildren<{ locales: Parameters<typeof resolveLocale>[0] }>) {
    return <AppLocaleContext.Provider value={resolveLocale(locales)}>{children}</AppLocaleContext.Provider>;
}

export function useLocale() {
    return useContext(AppLocaleContext);
}

export function useCopy() {
    const locale = useLocale();
    return useMemo(() => copyFor(locale), [locale]);
}
