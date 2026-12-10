import { copyFor, defaultLocale, type AppLocale } from '../localization/catalog';

const currentUrls = {
  privacy: 'https://saudediagnostica.com/radiant/privacidade/',
  support: 'https://saudediagnostica.com/radiant/suporte/',
  terms: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
} as const;

const urlsByLocale: Record<AppLocale, Record<keyof typeof currentUrls, string>> = {
  'pt-BR': currentUrls,
  // EUA-B3: trocar os destinos quando as páginas en-US forem aprovadas e publicadas.
  'en-US': { ...currentUrls },
};

export function legalLinksFor(locale: AppLocale) {
  const t = copyFor(locale);
  const urls = urlsByLocale[locale];
  return {
    privacy: {
      label: t('subscriptionPrivacy'),
      description: t('settingsLegalPrivacyDescription'),
      accessibilityHint: t('subscriptionPrivacyHint'),
      href: urls.privacy,
    },
    support: {
      label: t('settingsLegalSupport'),
      description: t('settingsLegalSupportDescription'),
      accessibilityHint: t('settingsLegalSupportHint'),
      href: urls.support,
    },
    terms: {
      label: t('subscriptionTerms'),
      description: t('settingsLegalTermsDescription'),
      accessibilityHint: t('subscriptionTermsHint'),
      href: urls.terms,
    },
  };
}

export const LEGAL_LINKS = legalLinksFor(defaultLocale);
