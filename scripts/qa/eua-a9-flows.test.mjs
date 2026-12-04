import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { QA_LESSONS, renderQaFlows, toEnglish } from './eua-a9-flows.mjs';

test('troca o texto de interface pelo par do catálogo e deixa o conteúdo da aula como veio', () => {
  assert.equal(toEnglish('Conferir resposta'), 'Check answer');
  assert.equal(toEnglish('Passo 2 de 8'), 'Step 2 of 8');
  assert.equal(toEnglish('Associar Root a Tip'), 'Match Root with Tip');
  // Texto de interface dentro de outro: o estado do ponto vem traduzido junto.
  assert.equal(toEnglish('Ponto 1, on the left, sem rótulo'), 'Point 1, on the left, unlabeled');
  assert.equal(toEnglish('Call the team'), 'Call the team');
});

test('os roteiros versionados estão em dia e nenhum seletor ficou em português', async () => {
  const files = await renderQaFlows();
  assert.equal(files.size, QA_LESSONS.length + 5);
  for (const [name, content] of files) {
    assert.equal(await readFile(new URL(`../../radiant-app/.maestro/eua-a9/${name}`, import.meta.url), 'utf8'), content, name);
    if (name === 'progresso-pt-br.yaml') continue;
    const selectors = content.split('\n').filter(line => /(?:tapOn|assertVisible|text|visible): '/.test(line)).join('\n');
    assert.doesNotMatch(selectors, /Continuar|Conferir|Passo \d|sem rótulo|Aumentar|Diminuir/, name);
  }
});
