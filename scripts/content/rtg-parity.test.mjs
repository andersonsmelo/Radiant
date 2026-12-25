import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import appContract from './load-app-contract.cjs';
import { structuralSignature, validateBatchParity, validateSourceParity } from './rtg-parity.mjs';

const fixtureText = await readFile(new URL('./fixtures/rtg-unit-fixture.json', import.meta.url), 'utf8');
const formatsText = await readFile(new URL('./fixtures/unidade-formatos.json', import.meta.url), 'utf8');
const cloneFixture = () => JSON.parse(fixtureText);
const factory = appContract.loadAppContract('features/student-checkpoints/batches/rtgBatchFactory.ts');

test('paridade aprova tradução com textos alterados e estrutura idêntica', () => {
  const pt = cloneFixture();
  const en = cloneFixture();
  en.unit.title = 'Entering the profession and care';
  en.lessons[0].title = 'The technologist role';
  const errors = validateSourceParity(pt, en);
  assert.deepEqual(errors, []);

  const ptBuilt = factory.buildRtgBatch(pt, [], { locale: 'pt-BR' });
  const enBuilt = factory.buildRtgBatch(en, [], { locale: 'en-US' });
  assert.deepEqual(validateBatchParity(ptBuilt.batch, enBuilt.batch), []);
  assert.equal(ptBuilt.batch.contentVersion, enBuilt.batch.contentVersion);
  assert.notEqual(ptBuilt.batch.materialSha256, enBuilt.batch.materialSha256);
});

test('paridade reprova troca de posição da alternativa correta (gabarito derivado de posição)', () => {
  const pt = cloneFixture();
  const en = cloneFixture();
  const options = en.lessons[0].interactions[0].options;
  const correctIdx = options.findIndex(o => o.correct);
  const wrongIdx = options.findIndex(o => !o.correct);
  options[correctIdx].correct = false;
  options[wrongIdx].correct = true;

  const errors = validateSourceParity(pt, en);
  assert.ok(errors.some(e => e.includes('gabarito (correct) diverge')));

  const ptBuilt = factory.buildRtgBatch(pt, [], { locale: 'pt-BR' });
  const enBuilt = factory.buildRtgBatch(en, [], { locale: 'en-US' });
  assert.ok(validateBatchParity(ptBuilt.batch, enBuilt.batch).length > 0);
});

test('paridade reprova troca de índice de categoria em categorize', () => {
  const pt = cloneFixture();
  const en = cloneFixture();
  const catInteraction = en.lessons.flatMap(l => l.interactions).find(i => i.type === 'categorize');
  if (!catInteraction) return;
  const otherCategory = catInteraction.categories.find(c => c !== catInteraction.items[0].category);
  catInteraction.items[0].category = otherCategory;

  const errors = validateSourceParity(pt, en);
  assert.ok(errors.some(e => e.includes('índice de categoria diverge')));
});

test('paridade do vídeo do conceito: ausente ou trocado na tradução reprova, na aula e no lote', () => {
  const doc = video => { const unit = JSON.parse(formatsText); delete unit.lessons[0].concept.visual; if (video) unit.lessons[0].concept.video = video; return unit; };
  const build = source => factory.buildRtgBatch(source, []).batch;
  const base = doc('inverso-do-quadrado');
  assert.deepEqual(validateSourceParity(base, doc('inverso-do-quadrado')), []);
  for (const other of [undefined, 'mediana-em-fila']) {
    assert.ok(validateSourceParity(base, doc(other)).some(error => /concept\.video diverge/.test(error)));
    assert.notDeepEqual(validateBatchParity(build(base), build(doc(other))), []);
  }
});

test('paridade do explainer: traduz textos, reprova passo a menos e vídeo trocado', () => {
  const doc = () => JSON.parse(formatsText);
  const explainerOf = unit => unit.lessons.flatMap(lesson => lesson.interactions).find(item => item.type === 'explainer');
  const en = doc();
  const item = explainerOf(en);
  item.question = 'The measuring point moves from 1 m to 4 m. What happens to the intensity?';
  item.steps.forEach((step, i) => { step.caption = `Caption ${i}`; step.description = `Description ${i}`; });
  assert.deepEqual(validateSourceParity(doc(), en), []);
  const build = source => factory.buildRtgBatch(source, []).batch;
  assert.deepEqual(validateBatchParity(build(doc()), build(en)), []);

  item.steps[0].caption = 'Changed again';
  const otherVideo = doc();
  explainerOf(otherVideo).videoId = 'mediana-em-fila';
  assert.ok(validateSourceParity(doc(), otherVideo).some(error => /referência de mídia/.test(error)));
  explainerOf(en).steps.pop();
  assert.ok(validateSourceParity(doc(), en).some(error => /contagem de steps em explainer diverge/.test(error)));
  // A assinatura do lote também vê o passo: sem ela, a tradução com um passo a menos passaria no segundo portão.
  const signature = unit => structuralSignature({ batchId: 'b', trackId: 't', unitId: 'u', contentVersion: 'v', competencyIds: [], checkpoint: { items: [] },
    activities: [{ id: 'a', competencyIds: [], provenance: { contentVersion: 'v', sourceIds: [] }, steps: [{ kind: 'interaction', interaction: { type: 'explainer', payload: { ...explainerOf(unit), steps: explainerOf(unit).steps.map((_, i) => ({ id: i })) } } }] }] });
  assert.notDeepEqual(signature(doc()), signature(en));
  assert.notDeepEqual(signature(doc()), signature(otherVideo));
});

test('assinatura estrutural captura contentVersion e IDs de checkpoint', () => {
  const pt = cloneFixture();
  const built = factory.buildRtgBatch(pt, [], { locale: 'pt-BR' });
  const sig = structuralSignature(built.batch);
  assert.equal(sig.contentVersion, 'rtg-2026-m01-v1');
  assert.equal(sig.checkpoint.items.length, 12);
});

test('es: a m01 traduzida tem a estrutura do português, e um id trocado reprova', async () => {
  const read = async name => JSON.parse(await readFile(new URL(`../../content-manifest/rtg-2026/aulas/${name}`, import.meta.url), 'utf8'));
  const [pt, es] = [await read('m01.json'), await read('es/m01.json')];
  assert.deepEqual(validateSourceParity(pt, es), []);
  assert.deepEqual(validateBatchParity(factory.buildRtgBatch(pt).batch, factory.buildRtgBatch(es, [], { locale: 'es' }).batch), []);
  es.lessons[0].interactions[0].id = 'traducido';
  assert.match(validateSourceParity(pt, es).join('\n'), /id diverge \(i1 vs traducido\)/);
});
