#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import appContract from './load-app-contract.cjs';
import { validateSourceParity } from './rtg-parity.mjs';

const source = new URL('../../content-manifest/rtg-2026/aulas/', import.meta.url);
const destination = new URL('../../docs/evidence/2026-11-29-lancamento-eua/a4/m01-lado-a-lado.md', import.meta.url);
const { categorizeDisplayOrder, clozeBankOrder, seededDisplayOrder } = appContract.loadAppContract(
  'features/student-checkpoints/batches/rtgBatchFactory.ts',
);

function markdownCell(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replace(/[\\`*_\[\]|]/g, '\\$&').replace(/\r?\n/g, '<br>');
}

function lessonFields(lesson) {
  const fields = [];
  const add = (path, label, value) => {
    if (typeof value !== 'string' || !value.trim()) {
      throw new Error(`${lesson.id}.${path}: texto ausente (${label})`);
    }
    fields.push({ path, label, value });
  };
  const dialogue = (path, label, line) => add(path, `${label} (${line.speaker})`, line.text);
  const choices = (path, label, item, includePrompt = true, afterOptions) => {
    if (includePrompt) add(`${path}.prompt`, `${label} · enunciado`, item.prompt);
    item.options.forEach((option, index) => {
      add(`${path}.options.${index}.label`, `${label} · alternativa ${index + 1}`, option.label);
    });
    afterOptions?.();
    item.options.forEach((option, index) => {
      const status = option.correct ? 'correta' : 'incorreta';
      add(`${path}.options.${index}.feedback`, `${label} · feedback da alternativa ${index + 1} (${status})`, option.feedback);
    });
  };

  add('title', 'Abertura · título', lesson.title);
  add('objective', 'Abertura · objetivo', lesson.objective);
  add('scene.setting', 'Abertura · cenário', lesson.scene.setting);
  lesson.scene.lines.forEach((line, index) => dialogue(`scene.lines.${index}`, `Abertura · fala ${index + 1}`, line));
  add('concept.title', 'Conceito · título', lesson.concept.title);
  add('concept.body', 'Conceito · texto', lesson.concept.body);
  lesson.concept.keyPoints.forEach((point, index) => add(`concept.keyPoints.${index}`, `Conceito · ponto ${index + 1}`, point));
  if (lesson.concept.visual?.alt !== undefined) add('concept.visual.alt', 'Conceito · descrição da figura', lesson.concept.visual.alt);

  lesson.interactions.forEach(item => {
    const label = `Exercício ${item.id.slice(1)}`;
    const seed = `interaction:rtg-2026:m01:aula-${lesson.id.slice(-2)}:${item.id}`;
    const field = (path, name, value) => add(`${item.id}.${path}`, `${label} · ${name}`, value);
    const hint = () => field('help', 'pista', item.help);
    if (item.type === 'case-decision') field('context', 'caso', item.context);
    field('prompt', 'enunciado', item.prompt);
    switch (item.type) {
      case 'multiple-choice':
      case 'case-decision':
      case 'multi-select':
        choices(item.id, label, item, false, hint);
        break;
      case 'ordering':
        seededDisplayOrder(item.items.map((value, index) => ({ value, index })), seed)
          .forEach(({ value, index }, position) => field(`items.${index}`, `cartão ${position + 1}`, value));
        break;
      case 'cloze': {
        field('text', 'texto com lacunas', item.text);
        const tokens = [...item.answers, ...item.distractors].map((value, index) => ({ id: `token:rtg-2026:m01:aula-${lesson.id.slice(-2)}:${item.id}:${index + 1}`, value }));
        const answers = tokens.slice(0, item.answers.length).map(token => token.id);
        clozeBankOrder(tokens, answers, seed).forEach(({ id, value }, index) => field(id, `opção do banco ${index + 1}`, value));
        break;
      }
      case 'true-false':
        item.statements.forEach((statement, index) => field(`statements.${index}.text`, `afirmação ${index + 1}`, statement.text));
        break;
      case 'categorize':
        item.categories.forEach((category, index) => field(`categories.${index}`, `grupo ${index + 1}`, category));
        categorizeDisplayOrder(item.items.map((entry, index) => ({ ...entry, index })), entry => entry.category, seed)
          .forEach((entry, position) => field(`items.${entry.index}`, `cartão ${position + 1}`, entry.label));
        break;
      case 'matching':
        item.pairs.forEach((pair, index) => {
          field(`pairs.${index}.left`, `par ${index + 1} · esquerda`, pair.left);
          field(`pairs.${index}.right`, `par ${index + 1} · direita`, pair.right);
        });
        break;
      default:
        throw new Error(`${lesson.id}.${item.id}: formato ainda não mapeado (${item.type})`);
    }
    if (!item.options) hint();
    if (item.statements) {
      item.statements.forEach((statement, index) => field(`statements.${index}.feedback`, `feedback da afirmação ${index + 1}`, statement.feedback));
    }
    if (item.feedbackCorrect !== undefined) field('feedbackCorrect', 'feedback de acerto', item.feedbackCorrect);
    if (item.feedbackIncorrect !== undefined) field('feedbackIncorrect', 'feedback de erro', item.feedbackIncorrect);
  });

  add('closing.title', 'Fechamento · título', lesson.closing.title);
  add('closing.body', 'Fechamento · texto', lesson.closing.body);
  if (lesson.closing.line) dialogue('closing.line', 'Fechamento · fala', lesson.closing.line);
  lesson.checkpoint.forEach((item, index) => choices(`checkpoint.${index}`, `Checkpoint · questão ${index + 1}`, item));
  add('recovery.guided.hook', 'Recuperação guiada · abertura', lesson.recovery.guided.hook);
  choices('recovery.guided.item', 'Recuperação guiada', lesson.recovery.guided.item);
  choices('recovery.transfer.item', 'Recuperação em outro contexto', lesson.recovery.transfer.item);
  return fields;
}

const [pt, en] = await Promise.all(['m01.json', 'en-US/m01.json'].map(async file => JSON.parse(await readFile(new URL(file, source), 'utf8'))));
const errors = validateSourceParity(pt, en);
if (errors.length) throw new Error(errors.join('\n'));
if (pt.unit.id !== 'm01' || pt.lessons.length !== 6) throw new Error('Esperadas as seis aulas da m01');

const lines = [
  '# M01 — caderno de revisão bilíngue', '',
  'Gerado por `node scripts/content/generate-m01-review-notebook.mjs` a partir de `aulas/m01.json` e `aulas/en-US/m01.json`.', '',
  `**Unidade em português:** ${pt.unit.title} — ${pt.unit.summary}`, '',
  `**Unit in English:** ${en.unit.title} — ${en.unit.summary}`, '',
  'Cada aula segue o percurso do aluno. As pistas e os feedbacks aparecem junto ao exercício correspondente. As duas questões de checkpoint atribuídas à aula e a recuperação vêm ao final de cada tabela. Nos exercícios de associação, os pares ficam juntos para facilitar a revisão.', '',
];
let rowCount = 0;
pt.lessons.forEach((lesson, index) => {
  const left = lessonFields(lesson);
  const right = lessonFields(en.lessons[index]);
  if (left.length !== right.length || left.some(({ path }, row) => path !== right[row].path)) {
    throw new Error(`${lesson.id}: campos visíveis divergem entre os idiomas`);
  }
  lines.push(`## ${lesson.id}`, '', '| Campo | Português (pt-BR) | Inglês (en-US) |', '| --- | --- | --- |');
  left.forEach(({ label, value }, row) => {
    lines.push(`| ${[label, value, right[row].value].map(markdownCell).join(' | ')} |`);
  });
  lines.push('');
  rowCount += left.length;
});

const markdown = lines.join('\n');
if (process.argv.includes('--check')) {
  if (await readFile(destination, 'utf8') !== markdown) throw new Error('Caderno desatualizado. Rode o gerador sem --check.');
} else {
  await writeFile(destination, markdown);
}
console.log(`M01: ${pt.lessons.length} aulas, ${rowCount} linhas bilíngues.`);
