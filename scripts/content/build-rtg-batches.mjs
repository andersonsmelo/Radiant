#!/usr/bin/env node
// Aulas-fonte (content-manifest/rtg-2026/aulas/*.json) → lotes de produção em
// TypeScript (radiant-app/src/features/student-checkpoints/batches/).
//
//   node scripts/content/build-rtg-batches.mjs           grava os arquivos gerados
//   node scripts/content/build-rtg-batches.mjs --check   falha se o gerado estiver defasado
//
// A saída depende só das aulas-fonte: ordem fixa da trilha, datas fixas da ADR,
// nenhum relógio. É isso que permite ao `--check` comparar byte a byte.
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import appContract from './load-app-contract.cjs';
import { lintUnit } from './rtg-lesson-lint.mjs';
import { validateBatchParity, validateSourceParity } from './rtg-parity.mjs';
import { creditedFigures, figurasErrors, readFiguras } from './rtg-figuras.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const DEFAULT_SOURCE = path.join(root, 'content-manifest/rtg-2026/aulas');
const DEFAULT_OUTPUT = path.join(root, 'radiant-app/src/features/student-checkpoints/batches');
const DEFAULT_IMAGES = path.join(root, 'content-manifest/rtg-2026/imagens.json');
const DEFAULT_EN_US_UNITS = path.join(root, 'content-manifest/rtg-2026/unidades-en-US.json');
const HEADER = '// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.\n// Não edite à mão: mude a aula-fonte e rode o gerador.\n';
// Orçamento de imagem real (fase B): o app carrega todo o cadastro no bundle.
const IMAGE_MAX_BYTES = 150 * 1024;
const IMAGES_MAX_BYTES = 15 * 1024 * 1024;
const GENERATED = /^(rtg-2026-.+|index|entries)\.ts$/;
const factory = appContract.loadAppContract('features/student-checkpoints/batches/rtgBatchFactory.ts');
const overlayContract = appContract.loadAppContract('features/student-checkpoints/batches/rtgLocaleOverlay.ts');
const { createProductionCurriculumCatalog } = appContract.loadAppContract('features/student-checkpoints/createProductionCurriculumCatalog.ts');
const { isValidLicensedImage } = appContract.loadAppContract('features/student-checkpoints/EditorialWideContract.ts');
const { DIAGRAMS } = appContract.loadAppContract('ui/diagrams/diagramRegistry.ts');
const { RTG_IMAGE_ALT_EN_US } = appContract.loadAppContract('features/student-checkpoints/batches/rtgImageAlt.ts');
const constantName = unit => `RTG_2026_${unit.toUpperCase().replace(/-/g, '_')}`;

/**
 * Função pura: recebe `{ file, doc }` de cada aula-fonte e devolve os arquivos a
 * gravar. Reprova a unidade inteira diante de qualquer erro do verificador ou
 * do contrato; nunca gera lote parcial.
 */
export function renderRtgBatches(inputs, images = [], figuras = [], localeSources = null) {
  const order = Array.from(factory.RTG_UNIT_ORDER);
  // Todo o cadastro vai para o app e para os créditos: o contrato só vê as imagens usadas.
  for (const image of images) if (!isValidLicensedImage(image)) throw new Error(`rtg-image-invalid:${image.id}`);
  const seen = new Set();
  const baseDocsByUnit = new Map();
  for (const { file, doc } of inputs) {
    const unit = doc?.unit?.id;
    let errors;
    try { errors = lintUnit(doc, { images }); }
    catch (error) { errors = [`forma inesperada: ${error.message}`]; }
    if (errors.length) throw new Error(`rtg-lint:${file}\n${errors.map(error => `  - ${error}`).join('\n')}`);
    if (!order.includes(unit)) throw new Error(`rtg-unknown-unit:${file}:${unit}`);
    if (file !== `${unit}.json`) throw new Error(`rtg-file-name:${file}: o arquivo de ${unit} deve se chamar ${unit}.json`);
    if (seen.has(unit)) throw new Error(`rtg-duplicate-unit:${unit}`);
    seen.add(unit);
    baseDocsByUnit.set(unit, doc);
  }
  const builds = [...inputs].sort((a, b) => order.indexOf(a.doc.unit.id) - order.indexOf(b.doc.unit.id)).map(({ file, doc }) => {
    try { return { unit: doc.unit.id, ...factory.buildRtgBatch(doc, images) }; }
    catch (error) { throw new Error(`rtg-contract:${file}:${error.message}`); }
  });
  const buildsByUnit = new Map(builds.map(entry => [entry.unit, entry]));
  // Identidades entre unidades e montagem da trilha: o mesmo compositor que o app usa.
  createProductionCurriculumCatalog(builds.map(({ batch, presentation }) => ({ batch, presentation })));

  const files = new Map();
  for (const { unit, batch } of builds) {
    files.set(`rtg-2026-${unit}.ts`, `${HEADER}import type { ProductionBatchV1 } from '../ProductionBatch';\n\nexport const ${constantName(unit)}: ProductionBatchV1 = ${JSON.stringify(batch, null, 2)};\n`);
  }
  files.set('index.ts', `${HEADER}import type { ProductionBatchV1 } from '../ProductionBatch';\n${
    builds.map(({ unit }) => `import { ${constantName(unit)} } from './rtg-2026-${unit}';\n`).join('')
  }\n/** Lotes da trilha rtg-2026 na ordem do percurso: núcleo de M01 a M14, depois os ramos. */\nexport const RTG_2026_BATCHES: readonly ProductionBatchV1[] = [${
    builds.map(({ unit }) => `\n  ${constantName(unit)},`).join('')}${builds.length ? '\n' : ''}];\n`);
  files.set('entries.ts', `${HEADER}import type { ProductionCatalogEntry } from '../createProductionCurriculumCatalog';\n\n/** Textos de apresentação de cada unidade, por batchId. */\nexport const RTG_2026_PRESENTATIONS: Readonly<Record<string, ProductionCatalogEntry['presentation']>> = ${
    JSON.stringify(Object.fromEntries(builds.map(({ batch, presentation }) => [batch.batchId, presentation])), null, 2)};\n`);
  files.set('rtgImages.ts', renderRtgImages(images, figuras));

  const localeUnitsSummary = {};
  if (localeSources && localeSources['en-US']) {
    const enSource = localeSources['en-US'];
    const enInputs = Array.isArray(enSource.units) ? enSource.units : [];
    const unitLabels = enSource.presentations && typeof enSource.presentations === 'object' ? enSource.presentations : {};
    const seenEn = new Set();
    // Alt por idioma: imagem usada sem texto em inglês fica com alt vazio e o contrato reprova a unidade.
    const enImages = images.map(image => ({ ...image, alt: enSource.imageAlts?.[image.id] ?? '' }));
    const enOverlays = [];

    for (const { file, doc } of enInputs) {
      const unit = doc?.unit?.id;
      let errors;
      try { errors = lintUnit(doc, { images, locale: 'en-US' }); }
      catch (error) { errors = [`forma inesperada: ${error.message}`]; }
      if (errors.length) throw new Error(`rtg-lint-en-US:${file}\n${errors.map(error => `  - ${error}`).join('\n')}`);
      if (!order.includes(unit)) throw new Error(`rtg-unknown-unit:${file}:${unit}`);
      if (file !== `${unit}.json`) throw new Error(`rtg-file-name:${file}: o arquivo de ${unit} deve se chamar ${unit}.json`);
      if (seenEn.has(unit)) throw new Error(`rtg-duplicate-unit:en-US:${unit}`);
      if (!baseDocsByUnit.has(unit)) throw new Error(`rtg-locale-orphan:en-US:${unit}`);
      seenEn.add(unit);

      // O mapa da trilha repete título e resumo da aula: os dois têm de ser iguais, e a aula é a fonte.
      if (Object.keys(unitLabels).length) {
        const label = unitLabels[unit];
        for (const field of ['title', 'summary']) {
          if (label?.[field] !== doc.unit[field]) throw new Error(`rtg-en-US-unit-label-mismatch:${unit}:${field}: unidades-en-US.json difere da aula`);
        }
      }

      const sourceParityErrors = validateSourceParity(baseDocsByUnit.get(unit), doc);
      if (sourceParityErrors.length) throw new Error(`rtg-parity-source:en-US:${file}\n${sourceParityErrors.map(error => `  - ${error}`).join('\n')}`);

      let enBuilt;
      try { enBuilt = factory.buildRtgBatch(doc, enImages, { locale: 'en-US' }); }
      catch (error) { throw new Error(`rtg-contract-en-US:${file}:${error.message}`); }

      const baseBuilt = buildsByUnit.get(unit);
      const batchParityErrors = validateBatchParity(baseBuilt.batch, enBuilt.batch);
      if (batchParityErrors.length) throw new Error(`rtg-parity-batch:en-US:${file}\n${batchParityErrors.map(error => `  - ${error}`).join('\n')}`);

      const overlay = overlayContract.extractRtgUnitOverlay(enBuilt, 'en-US');
      enOverlays.push({ unit, overlay });
    }

    enOverlays.sort((a, b) => order.indexOf(a.unit) - order.indexOf(b.unit));
    for (const { unit, overlay } of enOverlays) {
      files.set(
        `locales/en-US/rtg-2026-${unit}.ts`,
        `${HEADER}import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';\n\nexport const ${constantName(unit)}_EN_US: RtgUnitLocaleOverlay = ${JSON.stringify(overlay, null, 2)};\n`,
      );
    }

    const enPresentations = {};
    for (const { unit, batch } of builds) {
      const unitOverlay = enOverlays.find(entry => entry.unit === unit)?.overlay;
      if (unitOverlay) {
        enPresentations[batch.batchId] = unitOverlay.presentation;
      } else if (unitLabels[unit]) {
        const label = unitLabels[unit];
        if (!label.title?.trim() || !label.summary?.trim()) throw new Error(`rtg-en-US-unit-label-invalid:${unit}`);
        if (/\b(?:ARRT|ASRT)\b/.test(`${label.title} ${label.summary}`)) throw new Error(`rtg-en-US-unit-label-d1:${unit}`);
        enPresentations[batch.batchId] = {
          title: label.title,
          description: label.summary,
          unitTitle: label.title,
          reward: { title: 'Unit complete', description: `You completed the unit ${label.title}.` },
        };
      }
    }

    // Valida a composição completa do catálogo em en-US com overlays aplicados.
    const enCatalogEntries = builds.map(({ unit, batch, presentation }) => {
      const unitOverlay = enOverlays.find(entry => entry.unit === unit)?.overlay;
      return overlayContract.applyRtgLocaleOverlay({ batch, presentation }, unitOverlay, enPresentations[batch.batchId]);
    });
    createProductionCurriculumCatalog(enCatalogEntries, [], 'en-US');

    files.set(
      'locales/en-US/presentations.ts',
      `${HEADER}import type { RtgPresentationOverlay } from '../../rtgLocaleOverlay';\n\nexport const RTG_2026_EN_US_PRESENTATIONS: Readonly<Record<string, RtgPresentationOverlay>> = ${JSON.stringify(enPresentations, null, 2)};\n`,
    );
    files.set(
      'locales/en-US/index.ts',
      `${HEADER}import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';\nimport { RTG_2026_EN_US_PRESENTATIONS } from './presentations';\n${
        enOverlays.map(({ unit }) => `import { ${constantName(unit)}_EN_US } from './rtg-2026-${unit}';\n`).join('')
      }\nexport { RTG_2026_EN_US_PRESENTATIONS };\n\nexport const RTG_2026_EN_US_OVERLAYS: Readonly<Record<string, RtgUnitLocaleOverlay>> = {${
        enOverlays.map(({ unit, overlay }) => `\n  ${JSON.stringify(overlay.batchId)}: ${constantName(unit)}_EN_US,`).join('')
      }${enOverlays.length ? '\n' : ''}};\n`,
    );
    localeUnitsSummary['en-US'] = enOverlays.map(({ unit, overlay }) => ({
      unit, batchId: overlay.batchId, contentVersion: overlay.contentVersion, materialSha256: overlay.materialSha256,
    }));
  }

  return {
    files,
    units: builds.map(({ unit, batch }) => ({ unit, batchId: batch.batchId, lessons: batch.activities.length,
      checkpointItems: batch.checkpoint.items.length, materialSha256: batch.materialSha256 })),
    ...(Object.keys(localeUnitsSummary).length ? { locales: localeUnitsSummary } : {}),
  };
}

/** O módulo que o app importa: crédito de cada imagem e resolvedor local. Nunca devolve URL remota. */
function renderRtgImages(images, figuras) {
  const figureCredits = creditedFigures(figuras).map(({ id, author, license, licenseUrl, sourcePage, modification }) => ({ id, alt: DIAGRAMS[id]?.alt ?? '', author, license, licenseUrl, sourcePage, modification }));
  const entries = images.map(({ id, author, license, licenseUrl, sourcePage, modification, alt, width, height, file }) => {
    const credit = JSON.stringify({ id, author, license, licenseUrl, sourcePage, modification, alt, width, height }, null, 4).slice(0, -2);
    return `  ${credit.replace(/\n/g, '\n  ')},\n    "source": require('../../../../${file.replace(/^radiant-app\//, '')}'),\n  },`;
  });
  return `${HEADER}import type { ImageSourcePropType } from 'react-native';
import type { ResolvedInteractionImage } from '../../lesson-flow/renderers/InteractionImageSource';

export type RtgImageCredit = Readonly<{ id: string; author: string; license: string; licenseUrl: string; sourcePage: string; modification: string; alt: string; width: number; height: number; source: ImageSourcePropType }>;

export const RTG_IMAGES: readonly RtgImageCredit[] = [${entries.length ? `\n${entries.join('\n')}\n` : ''}];

/** Crédito da arte de terceiros das figuras desenhadas (registro: content-manifest/rtg-2026/figuras.json). */
export type RtgFigureCredit = Readonly<{ id: string; alt: string; author: string; license: string; licenseUrl: string; sourcePage: string; modification: string }>;

export const RTG_FIGURE_CREDITS: readonly RtgFigureCredit[] = ${JSON.stringify(figureCredits, null, 2)};

export function resolveRtgImage(ref: string): ResolvedInteractionImage | null {
  const image = RTG_IMAGES.find(entry => entry.id === ref);
  return image ? { source: image.source, width: image.width, height: image.height, alt: image.alt } : null;
}
`;
}

/** O registro de imagens, com cada arquivo conferido pelo hash. Sem registro, a trilha não tem imagem. */
export async function readRtgImages(registry = DEFAULT_IMAGES, baseDir = root) {
  let images;
  try { images = JSON.parse(await readFile(registry, 'utf8')); }
  catch (error) { if (error?.code === 'ENOENT') return []; throw error; }
  let total = 0;
  for (const image of images) {
    const bytes = await readFile(path.join(baseDir, image.file)).catch(() => null);
    if (!bytes) throw new Error(`rtg-image-missing:${image.id}`);
    if (createHash('sha256').update(bytes).digest('hex') !== image.sha256Asset) throw new Error(`rtg-image-sha:${image.id}`);
    if (bytes.length > IMAGE_MAX_BYTES) throw new Error(`rtg-image-too-large:${image.id}`);
    total += bytes.length;
  }
  if (total > IMAGES_MAX_BYTES) throw new Error('rtg-images-over-budget');
  return images;
}

export async function readRtgSources(sourceDir = DEFAULT_SOURCE) {
  let names = [];
  try { names = (await readdir(sourceDir)).filter(name => name.endsWith('.json')).sort(); }
  catch (error) { if (error?.code !== 'ENOENT') throw error; }
  const inputs = [];
  for (const file of names) {
    let doc;
    try { doc = JSON.parse(await readFile(path.join(sourceDir, file), 'utf8')); }
    catch (error) { throw new Error(`rtg-lint:${file}\n  - JSON inválido: ${error.message}`); }
    inputs.push({ file, doc });
  }
  return inputs;
}

export async function readRtgLocaleSources(sourceDir = DEFAULT_SOURCE, unitLabelsPath = DEFAULT_EN_US_UNITS) {
  const enDir = path.join(sourceDir, 'en-US');
  const enUnits = await readRtgSources(enDir);
  let presentations = null;
  try { presentations = JSON.parse(await readFile(unitLabelsPath, 'utf8')); }
  catch (error) { if (error?.code !== 'ENOENT') throw error; }
  if (!enUnits.length && !presentations) return null;
  return { 'en-US': { units: enUnits, presentations: presentations ?? {}, imageAlts: RTG_IMAGE_ALT_EN_US } };
}

/** Arquivos gerados que diferem do disco: defasados, ausentes ou sobrando. */
export async function staleRtgFiles(files, outputDir = DEFAULT_OUTPUT) {
  const stale = [];
  for (const [name, content] of files) {
    const current = await readFile(path.join(outputDir, name), 'utf8').catch(() => null);
    if (current !== content) stale.push(current === null ? `${name} (ausente)` : `${name} (defasado)`);
  }
  const existing = await readdir(outputDir).catch(() => []);
  for (const name of existing) if (/^rtg-2026-.+\.ts$/.test(name) && !files.has(name)) stale.push(`${name} (sem aula-fonte)`);
  const enDir = path.join(outputDir, 'locales/en-US');
  const existingEn = await readdir(enDir).catch(() => []);
  for (const name of existingEn) {
    const rel = `locales/en-US/${name}`;
    if (/^rtg-2026-.+\.ts$/.test(name) && !files.has(rel)) stale.push(`${rel} (sem aula-fonte)`);
  }
  return stale;
}

async function main() {
  const args = process.argv.slice(2);
  const option = name => args.find(arg => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
  if (args.some(arg => arg !== '--check' && !/^--(source|out)=/.test(arg))) throw new Error('usage: [--check] [--source=<dir>] [--out=<dir>]  (com --source, o registro de figuras não é validado: pastas de teste não o têm)');
  const outputDir = option('out') ? path.resolve(option('out')) : DEFAULT_OUTPUT;
  const sourceDir = option('source') ? path.resolve(option('source')) : DEFAULT_SOURCE;
  const sourceBase = option('source') ? path.join(sourceDir, '..') : null;
  const figuras = await readFiguras(sourceBase ? path.join(sourceBase, 'figuras.json') : undefined);
  const importedIds = Object.keys(DIAGRAMS).filter(id => DIAGRAMS[id].art === 'imported');
  const figuraErrors = figurasErrors(figuras, importedIds);
  if (!sourceBase && figuraErrors.length) throw new Error(`rtg-figuras:\n${figuraErrors.map(error => `  - ${error}`).join('\n')}`);
  const localeSources = await readRtgLocaleSources(sourceDir, sourceBase ? path.join(sourceBase, 'unidades-en-US.json') : DEFAULT_EN_US_UNITS);
  const { files, units, locales } = renderRtgBatches(
    await readRtgSources(sourceDir),
    await readRtgImages(sourceBase ? path.join(sourceBase, 'imagens.json') : DEFAULT_IMAGES),
    figuras,
    localeSources,
  );
  if (args.includes('--check')) {
    const stale = await staleRtgFiles(files, outputDir);
    if (stale.length) throw new Error(`rtg-generated-stale: rode node scripts/content/build-rtg-batches.mjs\n${stale.map(name => `  - ${name}`).join('\n')}`);
  } else {
    await mkdir(outputDir, { recursive: true });
    for (const name of await readdir(outputDir)) if (GENERATED.test(name) && /^rtg-2026-/.test(name) && !files.has(name)) await rm(path.join(outputDir, name));
    const enDir = path.join(outputDir, 'locales/en-US');
    for (const name of await readdir(enDir).catch(() => [])) if (/^rtg-2026-.+\.ts$/.test(name) && !files.has(`locales/en-US/${name}`)) await rm(path.join(enDir, name));
    for (const [name, content] of files) {
      const target = path.join(outputDir, name);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, content, 'utf8');
    }
  }
  process.stdout.write(`${JSON.stringify({ ok: true, mode: args.includes('--check') ? 'check' : 'write', units, ...(locales ? { locales } : {}) }, null, 2)}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch(error => {
  process.stderr.write(`${error.message}\n`); process.exitCode = 1;
});
