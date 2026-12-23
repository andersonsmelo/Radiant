import React, { createContext, useContext, useMemo } from 'react';
import { AppConfig } from '../config';
import { copyFor, defaultLocale, resolveLocale, setDeviceAppName } from './catalog';
import { setActiveLocale } from './activeLocale';

export const AppLocaleContext = createContext(defaultLocale);

export function LocalizationProvider({
    children,
    locales,
}: React.PropsWithChildren<{ locales: Parameters<typeof resolveLocale>[0] }>) {
    const resolved = resolveLocale(locales, AppConfig.ENABLE_SPANISH);
    setActiveLocale(resolved);
    setDeviceAppName(locales);
    return <AppLocaleContext.Provider value={resolved}>{children}</AppLocaleContext.Provider>;
}

export function useLocale() {
    return useContext(AppLocaleContext);
}

export function useCopy() {
    const locale = useLocale();
    return useMemo(() => copyFor(locale), [locale]);
}
