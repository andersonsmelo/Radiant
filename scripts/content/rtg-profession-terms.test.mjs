import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findProfessionTerms } from './rtg-profession-terms.mjs';

// [frase, opções, trechos esperados]
const BARRADOS = [
  ['O tecnólogo confere a ficha.', { locale: 'pt-BR' }, ['tecnólogo']],
  ['A tecnóloga posiciona o paciente.', { locale: 'pt-BR' }, ['tecnóloga']],
  ['Os Tecnólogos do plantão.', { locale: 'pt-BR' }, ['Tecnólogos']],
  ['O tecnologo sem acento também.', { locale: 'pt-BR' }, ['tecnologo']],
  ['Chame o técnico em radiologia.', { locale: 'pt-BR' }, ['técnico em radiologia']],
  ['Os técnicos de raios X da sala 2.', { locale: 'pt-BR' }, ['técnicos de raios X']],
  ['O técnico de imagem do turno.', { locale: 'pt-BR' }, ['técnico de imagem']],
  ['The technologist checks the ID.', { locale: 'en-US' }, ['technologist']],
  ['El TSID revisa la ficha.', { locale: 'es' }, ['TSID']],
  ['La técnica superior en imagen revisa.', { locale: 'es' }, ['técnica superior en imagen']],
  ['El tecnólogo médico del turno.', { locale: 'es' }, ['tecnólogo médico']],
  ['Una licenciada en producción de bioimágenes.', { locale: 'es' }, ['licenciada en producción de bioimágenes']],
  ['Un licenciado en bioimágenes.', { locale: 'es' }, ['licenciado en bioimágenes']],
  ['Los técnicos radiólogos del turno.', { locale: 'es' }, ['técnicos radiólogos']],
  ['Radiologic Technologists on shift.', { locale: 'en-US' }, ['Technologists']],
  ['O profissional de imagem confere.', { locale: 'pt-BR', unitId: 's-rt' }, ['profissional de imagem']],
  ['Os profissionais de bioimagem e imagem diagnóstica.', { locale: 'pt-BR', unitId: 's-rt' }, ['profissionais de bioimagem']],
  // A regra do termo da s-rt soma-se à geral, não a substitui.
  ['O tecnólogo de radioterapia.', { locale: 'pt-BR', unitId: 's-rt' }, ['tecnólogo']],
  ['The radiation therapy technologist.', { locale: 'en-US', unitId: 's-rt' }, ['technologist']],
];
const LIBERADOS = [
  ['O critério técnico decide.', { locale: 'pt-BR' }],
  ['A técnica de exposição muda o ruído.', { locale: 'pt-BR' }],
  ['A técnica em radiologia convencional.', { locale: 'pt-BR' }],
  ['Chegou um técnico de manutenção à porta.', { locale: 'pt-BR' }],
  ['A opinião do técnico da manutenção.', { locale: 'pt-BR' }],
  ['A tecnologia do detector mudou.', { locale: 'pt-BR' }],
  ['O profissional de imagem confere a ficha.', { locale: 'pt-BR', unitId: 'm01' }],
  ['O profissional de radioterapia explica a sessão.', { locale: 'pt-BR', unitId: 's-rt' }],
  ['The radiation therapist explains the session.', { locale: 'en-US', unitId: 's-rt' }],
  ['The imaging professional on shift.', { locale: 'en-US', unitId: 's-rt' }],
  ['A maintenance technician arrives at the door.', { locale: 'en-US' }],
  ['In a survey of radiographers, positioning led.', { locale: 'en-US' }],
  ['The technology of the detector changed.', { locale: 'en-US' }],
  ['El profesional de imagen revisa la ficha.', { locale: 'es' }],
  ['El criterio técnico decide, y el radiólogo informa.', { locale: 'es' }],
  // Cada idioma barra o seu termo: palavra do outro idioma não é dele.
  ['The tecnólogo word is Portuguese.', { locale: 'en-US' }],
];

for (const [frase, options, trechos] of BARRADOS) {
  test(`barra (${options.locale}${options.unitId ? `, ${options.unitId}` : ''}): ${frase}`, () => assert.deepEqual(findProfessionTerms(frase, options), trechos));
}
for (const [frase, options] of LIBERADOS) {
  test(`libera (${options.locale}${options.unitId ? `, ${options.unitId}` : ''}): ${frase}`, () => assert.deepEqual(findProfessionTerms(frase, options), []));
}
test('locale padrão é pt-BR', () => assert.deepEqual(findProfessionTerms('O tecnólogo assina.'), ['tecnólogo']));
test('valor que não é texto não quebra', () => assert.deepEqual(findProfessionTerms(undefined), []));
