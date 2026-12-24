// Termo de profissão nas aulas. Decisão I3 (docs/adr/ADR-2026-12-19-abertura-internacional-porta-p1.md):
// termo genérico igual em todos os países ("profissional de imagem", "imaging professional"),
// e na s-rt em português "profissional de radioterapia". Estes trechos reprovam a aula.
const B = '(?<![\\p{L}\\p{N}])';
const E = '(?![\\p{L}\\p{N}])';
const BY_LOCALE = {
  'pt-BR': [
    `${B}tecn[óo]log[oa]s?${E}`,
    // "técnico" sozinho é adjetivo ("critério técnico") e também o técnico da manutenção,
    // que fica; só barra com a área da profissão ao lado.
    `${B}t[ée]cnicos?\\s+(?:em|de|da)\\s+(?:radiologia|radioterapia|raios?[\\s-]?x|imagem)${E}`,
  ],
  'en-US': [`${B}technologists?${E}`],
  // Títulos regulados de um país (guia docs/content/es/guia-de-estilo-es.md, § 7.8).
  es: [
    `${B}TSID${E}`,
    `${B}t[ée]cnic[oa]s?\\s+superior(?:es)?\\s+en\\s+imagen${E}`,
    `${B}tecn[óo]log[oa]s?\\s+m[ée]dic[oa]s?${E}`,
    `${B}licenciad[oa]s?\\s+en\\s+(?:producción\\s+de\\s+)?bioim[áa]genes${E}`,
    `${B}t[ée]cnic[oa]s?\\s+radi[óo]log[oa]s?${E}`,
  ],
};
// Na radioterapia o termo não é o da imagem (exceção aprovada pelo dono em 2026-12-22).
const BY_UNIT = { 'pt-BR': { 's-rt': [`${B}profissiona(?:l|is)\\s+de\\s+(?:bio)?imagem${E}`] } };

/** Os trechos com termo de profissão vetado no idioma (e na unidade), na ordem em que aparecem. */
export function findProfessionTerms(value, { locale = 'pt-BR', unitId } = {}) {
  if (typeof value !== 'string') return [];
  const patterns = [...(BY_LOCALE[locale] ?? []), ...(BY_UNIT[locale]?.[unitId] ?? [])];
  return patterns
    .flatMap((source) => [...value.matchAll(new RegExp(source, 'giu'))].map((match) => ({ index: match.index, text: match[0] })))
    .sort((a, b) => a.index - b.index)
    .map((found) => found.text);
}
