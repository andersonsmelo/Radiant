import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import appContract from './load-app-contract.cjs';
import { structuralSignature, validateBatchParity, validateSourceParity } from './rtg-parity.mjs';

const fixtureText = await readFile(new URL('./fixtures/rtg-unit-fixture.json', import.meta.url), 'utf8');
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

test('assinatura estrutural captura contentVersion e IDs de checkpoint', () => {
  const pt = cloneFixture();
  const built = factory.buildRtgBatch(pt, [], { locale: 'pt-BR' });
  const sig = structuralSignature(built.batch);
  assert.equal(sig.contentVersion, 'rtg-2026-m01-v1');
  assert.equal(sig.checkpoint.items.length, 12);
});
