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
import { ANIMATIONS, ANIMATIONS_FILE, lintUnit } from './rtg-lesson-lint.mjs';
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
// Vídeo mudo do `explainer`; o quadro parado de cada pausa segue o teto das imagens.
const VIDEO_MAX_BYTES = 800 * 1024;
const GENERATED = /^(rtg-2026-.+|index|entries)\.ts$/;
const factory = appContract.loadAppContract('features/student-checkpoints/batches/rtgBatchFactory.ts');
const overlayContract = appContract.loadAppContract('features/student-checkpoints/batches/rtgLocaleOverlay.ts');
const { createProductionCurriculumCatalog } = appContract.loadAppContract('features/student-checkpoints/createProductionCurriculumCatalog.ts');
const { isValidLicensedImage } = appContract.loadAppContract('features/student-checkpoints/EditorialWideContract.ts');
const { DIAGRAMS } = appContract.loadAppContract('ui/diagrams/diagramRegistry.ts');
const { RTG_IMAGE_ALT_EN_US, RTG_IMAGE_ALT_ES } = appContract.loadAppContract('features/student-checkpoints/batches/rtgImageAlt.ts');
// Idiomas traduzidos e o sufixo das constantes geradas de cada um; a pasta das aulas tem o nome do idioma.
const TRANSLATIONS = { 'en-US': 'EN_US', es: 'ES' };
const constantName = unit => `RTG_2026_${unit.toUpperCase().replace(/-/g, '_')}`;

/**
 * Função pura: recebe `{ file, doc }` de cada aula-fonte e devolve os arquivos a
 * gravar. Reprova a unidade inteira diante de qualquer erro do verificador ou
 * do contrato; nunca gera lote parcial.
 */
export function renderRtgBatches(inputs, images = [], figuras = [], localeSources = null, animations = ANIMATIONS) {
  const order = Array.from(factory.RTG_UNIT_ORDER);
  // Todo o cadastro vai para o app e para os créditos: o contrato só vê as imagens usadas.
  for (const image of images) if (!isValidLicensedImage(image)) throw new Error(`rtg-image-invalid:${image.id}`);
  const seen = new Set();
  const baseDocsByUnit = new Map();
  for (const { file, doc } of inputs) {
    const unit = doc?.unit?.id;
    let errors;
    try { errors = lintUnit(doc, { images, animations }); }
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
  files.set('rtgAnimations.ts', renderRtgAnimations(animations));

  const localeUnitsSummary = {};
  for (const [locale, suffix] of Object.entries(TRANSLATIONS)) {
    const source = localeSources?.[locale];
    if (!source) continue;
    const translated = Array.isArray(source.units) ? source.units : [];
    const unitLabels = source.presentations && typeof source.presentations === 'object' ? source.presentations : {};
    const seenTranslated = new Set();
    // Alt por idioma: imagem usada sem texto no idioma fica com alt vazio e o contrato reprova a unidade.
    const localizedImages = images.map(image => ({ ...image, alt: source.imageAlts?.[image.id] ?? '' }));
    const localeOverlays = [];

    for (const { file, doc } of translated) {
      const unit = doc?.unit?.id;
      let errors;
      try { errors = lintUnit(doc, { images, locale, animations }); }
      catch (error) { errors = [`forma inesperada: ${error.message}`]; }
      if (errors.length) throw new Error(`rtg-lint-${locale}:${file}\n${errors.map(error => `  - ${error}`).join('\n')}`);
      if (!order.includes(unit)) throw new Error(`rtg-unknown-unit:${file}:${unit}`);
      if (file !== `${unit}.json`) throw new Error(`rtg-file-name:${file}: o arquivo de ${unit} deve se chamar ${unit}.json`);
      if (seenTranslated.has(unit)) throw new Error(`rtg-duplicate-unit:${locale}:${unit}`);
      if (!baseDocsByUnit.has(unit)) throw new Error(`rtg-locale-orphan:${locale}:${unit}`);
      seenTranslated.add(unit);

      // O mapa da trilha repete título e resumo da aula: os dois têm de ser iguais, e a aula é a fonte.
      if (Object.keys(unitLabels).length) {
        const label = unitLabels[unit];
        for (const field of ['title', 'summary']) {
          if (label?.[field] !== doc.unit[field]) throw new Error(`rtg-${locale}-unit-label-mismatch:${unit}:${field}: unidades-${locale}.json difere da aula`);
        }
      }

      const sourceParityErrors = validateSourceParity(baseDocsByUnit.get(unit), doc);
      if (sourceParityErrors.length) throw new Error(`rtg-parity-source:${locale}:${file}\n${sourceParityErrors.map(error => `  - ${error}`).join('\n')}`);

      let localeBuilt;
      try { localeBuilt = factory.buildRtgBatch(doc, localizedImages, { locale }); }
      catch (error) { throw new Error(`rtg-contract-${locale}:${file}:${error.message}`); }

      const baseBuilt = buildsByUnit.get(unit);
      const batchParityErrors = validateBatchParity(baseBuilt.batch, localeBuilt.batch);
      if (batchParityErrors.length) throw new Error(`rtg-parity-batch:${locale}:${file}\n${batchParityErrors.map(error => `  - ${error}`).join('\n')}`);

      const overlay = overlayContract.extractRtgUnitOverlay(localeBuilt, locale);
      localeOverlays.push({ unit, overlay });
    }

    localeOverlays.sort((a, b) => order.indexOf(a.unit) - order.indexOf(b.unit));
    for (const { unit, overlay } of localeOverlays) {
      files.set(
        `locales/${locale}/rtg-2026-${unit}.ts`,
        `${HEADER}import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';\n\nexport const ${constantName(unit)}_${suffix}: RtgUnitLocaleOverlay = ${JSON.stringify(overlay, null, 2)};\n`,
      );
    }

    const localePresentations = {};
    for (const { unit, batch } of builds) {
      const unitOverlay = localeOverlays.find(entry => entry.unit === unit)?.overlay;
      if (unitOverlay) {
        localePresentations[batch.batchId] = unitOverlay.presentation;
      } else if (unitLabels[unit]) {
        const label = unitLabels[unit];
        if (!label.title?.trim() || !label.summary?.trim()) throw new Error(`rtg-${locale}-unit-label-invalid:${unit}`);
        if (/\b(?:ARRT|ASRT)\b/.test(`${label.title} ${label.summary}`)) throw new Error(`rtg-${locale}-unit-label-d1:${unit}`);
        localePresentations[batch.batchId] = {
          title: label.title,
          description: label.summary,
          unitTitle: label.title,
          reward: { title: 'Unit complete', description: `You completed the unit ${label.title}.` },
        };
      }
    }

    // Valida a composição completa do catálogo no idioma com overlays aplicados.
    const localeCatalogEntries = builds.map(({ unit, batch, presentation }) => {
      const unitOverlay = localeOverlays.find(entry => entry.unit === unit)?.overlay;
      return overlayContract.applyRtgLocaleOverlay({ batch, presentation }, unitOverlay, localePresentations[batch.batchId]);
    });
    createProductionCurriculumCatalog(localeCatalogEntries, [], locale);

    files.set(
      `locales/${locale}/presentations.ts`,
      `${HEADER}import type { RtgPresentationOverlay } from '../../rtgLocaleOverlay';\n\nexport const RTG_2026_${suffix}_PRESENTATIONS: Readonly<Record<string, RtgPresentationOverlay>> = ${JSON.stringify(localePresentations, null, 2)};\n`,
    );
    files.set(
      `locales/${locale}/index.ts`,
      `${HEADER}import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';\nimport { RTG_2026_${suffix}_PRESENTATIONS } from './presentations';\n${
        localeOverlays.map(({ unit }) => `import { ${constantName(unit)}_${suffix} } from './rtg-2026-${unit}';\n`).join('')
      }\nexport { RTG_2026_${suffix}_PRESENTATIONS };\n\nexport const RTG_2026_${suffix}_OVERLAYS: Readonly<Record<string, RtgUnitLocaleOverlay>> = {${
        localeOverlays.map(({ unit, overlay }) => `\n  ${JSON.stringify(overlay.batchId)}: ${constantName(unit)}_${suffix},`).join('')
      }${localeOverlays.length ? '\n' : ''}};\n`,
    );
    localeUnitsSummary[locale] = localeOverlays.map(({ unit, overlay }) => ({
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

/** Vídeos do `explainer`: os tempos de cada pausa, em ms, e os ativos locais. */
function renderRtgAnimations(animations) {
  const asset = file => `require('../../../../${file.replace(/^radiant-app\//, '')}')`;
  const entries = animations.map(({ id, file, width, height, durationMs, pauses }) => `  ${JSON.stringify(id)}: {
    width: ${width}, height: ${height}, durationMs: ${durationMs},
    video: ${asset(file)},
    pauses: [
${pauses.map(({ startMs, endMs, still }) => `      { startMs: ${startMs}, endMs: ${endMs}, still: ${asset(still)} },\n`).join('')}    ],
  },\n`);
  return `${HEADER.replace('rtg-2026/aulas', 'rtg-2026/animacoes.json').replace('a aula-fonte', 'o cadastro')}
export type RtgAnimation = Readonly<{ width: number; height: number; durationMs: number; video: number; pauses: readonly Readonly<{ startMs: number; endMs: number; still: number }>[] }>;

/** Vídeos mudos da animação explicativa. Em cada pausa, de \`startMs\` a \`endMs\`, nada se move. */
export const RTG_ANIMATIONS: Readonly<Record<string, RtgAnimation>> = {${entries.length ? `\n${entries.join('')}` : ''}};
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

/** O cadastro de vídeos, com os tempos das pausas e cada arquivo conferidos. */
export async function readRtgAnimations(registry = ANIMATIONS_FILE, baseDir = root) {
  let animations;
  try { animations = JSON.parse(await readFile(registry, 'utf8')); }
  catch (error) { if (error?.code === 'ENOENT') return []; throw error; }
  const ids = new Set();
  for (const { id, file, sha256Asset, width, height, durationMs, pauses } of animations) {
    if (!/^[a-z0-9-]+$/.test(id) || ids.has(id)) throw new Error(`rtg-animation-id:${id}`);
    ids.add(id);
    const times = pauses.flatMap(({ startMs, endMs }) => [startMs, endMs]);
    // Início e fim em ordem crescente, da primeira pausa à última, dentro da duração.
    if (![width, height, durationMs, ...times].every(Number.isInteger) || times.some((time, i) => time <= (times[i - 1] ?? 0)) || times.at(-1) > durationMs) throw new Error(`rtg-animation-pauses:${id}`);
    const bytes = await readFile(path.join(baseDir, file)).catch(() => null);
    if (!bytes) throw new Error(`rtg-animation-missing:${id}`);
    if (createHash('sha256').update(bytes).digest('hex') !== sha256Asset) throw new Error(`rtg-animation-sha:${id}`);
    if (bytes.length > VIDEO_MAX_BYTES) throw new Error(`rtg-animation-too-large:${id}`);
    for (const { still } of pauses) {
      const frame = await readFile(path.join(baseDir, still ?? '')).catch(() => null);
      if (!frame) throw new Error(`rtg-animation-still-missing:${id}:${still}`);
      if (frame.length > IMAGE_MAX_BYTES) throw new Error(`rtg-animation-still-too-large:${id}:${still}`);
    }
  }
  return animations;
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
  const enUnits = await readRtgSources(path.join(sourceDir, 'en-US'));
  let presentations = null;
  try { presentations = JSON.parse(await readFile(unitLabelsPath, 'utf8')); }
  catch (error) { if (error?.code !== 'ENOENT') throw error; }
  // O espanhol chega em lotes e não tem mapa de nomes: unidade sem aula em `es/` fica fora do índice, e o app usa a inglesa.
  const esUnits = await readRtgSources(path.join(sourceDir, 'es'));
  const sources = {
    ...(enUnits.length || presentations ? { 'en-US': { units: enUnits, presentations: presentations ?? {}, imageAlts: RTG_IMAGE_ALT_EN_US } } : {}),
    ...(esUnits.length ? { es: { units: esUnits, presentations: {}, imageAlts: RTG_IMAGE_ALT_ES } } : {}),
  };
  return Object.keys(sources).length ? sources : null;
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
  for (const locale of Object.keys(TRANSLATIONS)) for (const name of await readdir(path.join(outputDir, 'locales', locale)).catch(() => [])) {
    const rel = `locales/${locale}/${name}`;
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
    await readRtgAnimations(sourceBase ? path.join(sourceBase, 'animacoes.json') : ANIMATIONS_FILE),
  );
  if (args.includes('--check')) {
    const stale = await staleRtgFiles(files, outputDir);
    if (stale.length) throw new Error(`rtg-generated-stale: rode node scripts/content/build-rtg-batches.mjs\n${stale.map(name => `  - ${name}`).join('\n')}`);
  } else {
    await mkdir(outputDir, { recursive: true });
    for (const name of await readdir(outputDir)) if (GENERATED.test(name) && /^rtg-2026-/.test(name) && !files.has(name)) await rm(path.join(outputDir, name));
    for (const locale of Object.keys(TRANSLATIONS)) {
      const localeDir = path.join(outputDir, 'locales', locale);
      for (const name of await readdir(localeDir).catch(() => [])) if (/^rtg-2026-.+\.ts$/.test(name) && !files.has(`locales/${locale}/${name}`)) await rm(path.join(localeDir, name));
    }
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
