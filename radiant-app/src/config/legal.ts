import { copyFor, defaultLocale, type AppLocale } from '../localization/catalog';

const currentUrls = {
  privacy: 'https://saudediagnostica.com/radiant/privacidade/',
  support: 'https://saudediagnostica.com/radiant/suporte/',
  terms: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
} as const;

const englishUrls = {
  privacy: 'https://saudediagnostica.com/radtech-daily/en/privacy/',
  support: 'https://saudediagnostica.com/radtech-daily/en/support/',
  terms: currentUrls.terms,
};

const urlsByLocale: Record<AppLocale, Record<keyof typeof currentUrls, string>> = {
  'pt-BR': currentUrls,
  // Termos: contrato padrão da Apple em todos os idiomas (decisão do dono em 2026-12-17).
  'en-US': englishUrls,
  es: {
    privacy: 'https://saudediagnostica.com/radtech-daily/es/privacy/',
    support: 'https://saudediagnostica.com/radtech-daily/es/support/',
    terms: currentUrls.terms,
  },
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
