#!/usr/bin/env node
// EUA-A9: roteiros Maestro das aulas em en-US para o QA no simulador.
//
//   node scripts/qa/eua-a9-flows.mjs           grava em radiant-app/.maestro/eua-a9/
//   node scripts/qa/eua-a9-flows.mjs --check   sai com 1 se algum roteiro versionado difere
//
// Reaproveita `lessonCommands` do gerador pt-BR sobre o lote en-US e troca cada texto de interface
// pelo par do catálogo (mesma chave, outro idioma). Rótulo de conteúdo já vem em inglês do lote.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import appContract from '../content/load-app-contract.cjs';
import { readRtgImages, readRtgLocaleSources, readRtgSources } from '../content/build-rtg-batches.mjs';
import { escapeMaestro, lessonCommands, link, openLink, quote } from './generate-rtg-maestro.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const OUTPUT = path.join(root, 'radiant-app/.maestro/eua-a9');
const factory = appContract.loadAppContract('features/student-checkpoints/batches/rtgBatchFactory.ts');
const { catalogs } = appContract.loadAppContract('localization/catalog.ts');
const { setActiveLocale } = appContract.loadAppContract('localization/activeLocale.ts');

/** As aulas do QA: juntas cobrem as 16 famílias de interação, imagem real, bancada e uma especialidade. */
export const QA_LESSONS = ['m01-01', 'm17-05', 'm23-04', 'm26-04', 'm28-06', 's-od-01'];

// Só chaves de aula, da mais literal para a menos: um modelo que é só `{label}` casaria com tudo.
const literal = template => template.replace(/\{\w+\}/g, '');
const templates = Object.entries(catalogs['pt-BR'])
  .filter(([key, template]) => /^lesson/.test(key) && literal(template).replace(/[^\p{L}]/gu, '').length >= 4)
  .sort(([, a], [, b]) => literal(b).length - literal(a).length)
  .map(([key, template]) => {
    const names = [];
    const pattern = template.split(/(\{\w+\})/).map(part => {
      const name = /^\{(\w+)\}$/.exec(part)?.[1];
      if (!name) return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      names.push(name);
      return '(.+)';
    }).join('');
    return { key, names, regex: new RegExp(`^${pattern}$`, 's') };
  });

/** O texto de interface em inglês; texto sem par no catálogo (conteúdo da aula) volta igual. */
export function toEnglish(text) {
  for (const { key, names, regex } of templates) {
    const match = regex.exec(text);
    if (!match) continue;
    // Um valor pode ser outro texto de interface ("sem rótulo" dentro do rótulo do ponto).
    const values = Object.fromEntries(names.map((name, index) => [name, toEnglish(match[index + 1])]));
    return catalogs['en-US'][key].replace(/\{(\w+)\}/g, (token, name) => values[name] ?? token);
  }
  return text;
}

const unescape = text => text.replace(/''/g, "'").replace(/\\([.?()[\]+*^$|{}\\])/g, '$1');
const SELECTOR = /^(\s*(?:- tapOn|- assertVisible|text|visible): )'((?:[^']|'')*)'$/;

/** Troca os seletores por texto e fotografa cada passo, cada resposta marcada e cada retorno. */
function localize(commands, shot) {
  const out = [];
  let step = 0;
  let part = 0;
  const take = label => out.push(`- takeScreenshot: ${shot}-${String(step).padStart(2, '0')}-${String(++part).padStart(2, '0')}-${label}`);
  for (const command of commands) {
    const lines = command.split('\n').map(line => {
      const match = SELECTOR.exec(line);
      return match ? `${match[1]}${quote(escapeMaestro(toEnglish(unescape(match[2]))))}` : line;
    });
    // O ponto da figura fica sob o cabeçalho fixo, e a opção de múltipla seleção sob o rodapé fixo, quando a rolagem para na borda: centralize antes do toque.
    const point = /^- scrollUntilVisible:/.test(lines[0]) && /text: 'Point \d+, |id: 'multi-select-/.test(lines.join('\n')) && !/centerElement/.test(lines.join('\n'));
    const english = lines.join('\n') + (point ? '\n    centerElement: true' : '');
    const check = english === `- tapOn: ${quote(escapeMaestro(catalogs['en-US'].lessonCheckAnswer))}`;
    if (check) take('answered');
    out.push(english);
    if (check) take('feedback');
    if (/^- assertVisible: 'Step \d+ of \d+'$/.test(english)) { step += 1; part = 0; take('step'); }
  }
  take('summary');
  return out;
}

/** Os prazos de abertura são folgados (4 min): com a máquina carregada, a primeira abertura depois de limpar o estado passou de 3 min em 2026-12-05; a espera sai assim que a tela aparece. */
/** Abre o app no idioma pedido. Limpando o estado, o menu do dev client sobe por cima da apresentação depois de o pacote carregar: espere por ele. */
const launch = (locale, clearState) => [
  `- launchApp:\n    arguments:\n      radiantReduceMotion: '1'\n      radiantLocale: '${locale}'\n      '--initialUrl': 'http://127.0.0.1:8081'\n    clearState: ${clearState}\n    permissions:\n      all: deny`,
  "- extendedWaitUntil:\n    visible: 'This is the developer menu\\. .*'\n    timeout: " + (clearState ? 240000 : 8000) + '\n    optional: true',
  '- runFlow: ../subflows/dismiss-dev-client.yaml',
  "- extendedWaitUntil:\n    visible:\n      id: 'welcome-skip|journey-trail'\n    timeout: 240000",
  '- runFlow: ../subflows/dismiss-first-run.yaml',
  '- assertVisible:\n    id: journey-trail',
];

const flow = (name, opening, commands) => [
  'appId: com.ascendcreative.radiant', `name: ${quote(`EUA-A9: ${name}`)}`, 'tags:', '  - explicit', '  - localization', '  - eua-a9', '---',
  '# Gerado por scripts/qa/eua-a9-flows.mjs a partir da aula-fonte. Não edite à mão.',
  ...opening, ...commands,
].join('\n') + '\n';

export async function renderQaFlows() {
  const images = await readRtgImages();
  const locale = (await readRtgLocaleSources())['en-US'];
  const enImages = images.map(image => ({ ...image, alt: locale.imageAlts?.[image.id] ?? '' }));
  const ptDocs = new Map((await readRtgSources()).map(({ doc }) => [doc.unit.id, doc]));
  const files = new Map();
  // EUA-A10p: as partes do roteiro das capturas de loja, juntadas depois do laço.
  const store = {};
  // O laboratório lê unidades e rótulos do idioma ativo; o roteiro toca "Increase <rótulo>".
  setActiveLocale('en-US');
  try {
    for (const lessonId of QA_LESSONS) {
      const [unit, number] = [lessonId.slice(0, lessonId.lastIndexOf('-')), lessonId.slice(lessonId.lastIndexOf('-') + 1)];
      const doc = locale.units.find(entry => entry.doc.unit.id === unit)?.doc;
      if (!doc || !ptDocs.has(unit)) throw new Error(`eua-a9-unknown-unit:${unit}`);
      const { batch } = factory.buildRtgBatch(doc, enImages, { locale: 'en-US' });
      const activity = batch.activities.find(candidate => candidate.id.endsWith(`:aula-${number}`));
      if (!activity) throw new Error(`eua-a9-unknown-lesson:${lessonId}`);
      const lesson = [...openLink(link('learn', { blockId: activity.id, nodeId: `node:${activity.id}` })), ...localize(lessonCommands(activity), lessonId)];
      files.set(`${lessonId}.yaml`, flow(`${lessonId} em en-US até o resumo`, launch('en-US', true), lesson));

      if (lessonId === 'm01-01') {
        store.lesson = localize(lessonCommands(activity), 'loja-aula');
        const next = batch.activities.find(candidate => candidate.id.endsWith(':aula-02'));
        store.next = openLink(link('learn', { blockId: next.id, nodeId: `node:${next.id}` }));
        // O passeio pelas telas: primeira abertura, aula, avaliação, resultado, revisão e as telas de conta.
        const competency = activity.competencyIds[0];
        const items = batch.checkpoint.items.filter(item => item.competencyIds[0] === competency);
        const en = catalogs['en-US'];
        const tap = label => [`- scrollUntilVisible:\n    element:\n      text: ${quote(escapeMaestro(label))}`, `- tapOn: ${quote(escapeMaestro(label))}`];
        const shot = name => `- takeScreenshot: telas-${name}`;
        const tapId = id => `- tapOn:\n    id: ${id}`;
        const seen = id => `- assertVisible:\n    id: ${id}`;
        const checkpoint = [
          ...openLink(link('checkpoint', { nodeId: `node:${batch.checkpoint.id}:${competency.split(':').at(-1)}` })),
          `- extendedWaitUntil:\n    visible: ${quote(escapeMaestro(en.checkpointStartCta))}\n    timeout: 15000`, shot('10-checkpoint-start'),
          `- tapOn: ${quote(escapeMaestro(en.checkpointStartCta))}`,
          ...items.flatMap((item, index) => {
            const correct = item.options.find(option => option.id === item.correctOptionId);
            return [...tap(correct.label), ...(index ? [] : [shot('11-checkpoint-question')]), ...tap(index === items.length - 1 ? en.checkpointSubmitCta : en.checkpointNextQuestionCta)];
          }),
          `- extendedWaitUntil:\n    visible: ${quote(escapeMaestro(en.checkpointCompletedTitle))}\n    timeout: 15000`, shot('12-checkpoint-result'),
        ];
        files.set('telas.yaml', flow('telas em en-US, da primeira abertura à tela de planos', [
          // A apresentação tem um slide, e o botão dela abre a primeira aula sem passar pela trilha.
          ...launch('en-US', true).slice(0, -2), shot('01-first-run'), tapId('welcome-continue'),
        ], [
          ...localize(lessonCommands(activity), 'telas-aula'), tapId('lesson-summary-continue'), seen('journey-trail'), shot('09-trail-after-lesson'),
          ...checkpoint,
          ...openLink('radiantapp://review'),
          "- extendedWaitUntil:\n    visible:\n      id: 'review-title|review-empty|content-updated-screen'\n    timeout: 15000", shot('13-review'),
          // Relançar sem limpar: volta à trilha com o progresso, sem depender do botão de cada tela.
          ...launch('en-US', false), shot('14-trail-with-progress'),
          // Por link: logo depois de abrir, a trilha ainda rola até o nó ativo e o toque na linha de missões se perde.
          ...openLink('radiantapp://missions'), seen('missions-title'), shot('15-missions'), tapId('missions-back'), seen('journey-trail'),
          tapId('tab-profile'), seen('profile-identity-text'), shot('16-profile'),
          '- scroll', shot('17-profile-lower'),
          // A liga não entra: AppConfig.ENABLE_LEAGUE está desligado nesta build, e a rota /league volta para a trilha.
          '- scrollUntilVisible:\n    element:\n      id: profile-settings\n    direction: UP', tapId('profile-settings'), seen('settings-title'), shot('19-settings'),
          '- scroll', shot('20-settings-lower'),
          '- scrollUntilVisible:\n    element:\n      id: settings-image-credits\n    direction: DOWN\n    centerElement: true', shot('21-settings-end'),
          tapId('settings-image-credits'), seen('image-credits-title'), shot('22-image-credits'),
          ...openLink('radiantapp://licencas'), seen('font-licenses-title'), shot('23-font-licenses'),
          ...openLink('radiantapp://subscription'),
          '- extendedWaitUntil:\n    visible:\n      id: subscription-benefits\n    timeout: 15000', shot('24-subscription'),
          '- scroll', shot('25-subscription-lower'),
        ]));
        // A liga só existe com EXPO_PUBLIC_ENABLE_LEAGUE=true no Metro, como no perfil de produção do eas.json.
        files.set('liga.yaml', flow('liga em en-US, com a liga ligada como na build de produção', launch('en-US', false), [
          ...openLink('radiantapp://league'), seen('league-title'), shot('18-league'), '- scroll', shot('18-league-lower'),
        ]));
        const completed = title => `- extendedWaitUntil:\n    visible: ${quote(`${escapeMaestro(title)}\\. ${escapeMaestro(en.journeyCompleted)}\\.`)}\n    timeout: 30000`;
        const lessonTitle = source => source.lessons.find(entry => entry.id === lessonId).title;
        files.set('progresso-en-us.yaml', flow('relança em en-US sem limpar e confere a aula concluída em pt-BR', launch('en-US', false), [completed(lessonTitle(doc)), '- takeScreenshot: progresso-en-us']));
        files.set('progresso-pt-br.yaml', flow('relança em pt-BR sem limpar e confere a aula concluída em en-US', launch('pt-BR', false), [
          `- extendedWaitUntil:\n    visible: ${quote(`${escapeMaestro(lessonTitle(ptDocs.get(unit)))}\\. ${escapeMaestro(catalogs['pt-BR'].journeyCompleted)}\\.`)}\n    timeout: 30000`, '- takeScreenshot: progresso-pt-br']));
      }
      if (lessonId === 'm28-06') {
        // Até a comparação de tomografias reais conferida (passo 4), a tela de "formatos" da ficha.
        const formats = localize(lessonCommands(activity), 'loja-formatos');
        // O primeiro "Continue" confere a escolha e o segundo avança: o corte tira o segundo.
        const untilFeedback = formats.join('\n').split("- assertVisible: 'Step 5 of ")[0].trimEnd().split('\n').slice(0, -1).join('\n');
        store.formats = [...openLink(link('learn', { blockId: activity.id, nodeId: `node:${activity.id}` })), untilFeedback, '- waitForAnimationToEnd:\n    timeout: 5000', '- takeScreenshot: loja-04-formats'];
        // Para na comparação com imagem real (passo 4), para ler a árvore de acessibilidade com `maestro hierarchy`.
        files.set('a11y-m28-06.yaml', flow('m28-06 em en-US parada na comparação com imagem real', launch('en-US', true),
          [...openLink(link('learn', { blockId: activity.id, nodeId: `node:${activity.id}` })), ...localize(lessonCommands(activity, new Map([[4, []]])), 'a11y-m28-06').slice(0, -1)]));
      }
    }
    // As seis telas da ficha en-US (roteiro do App Store Connect, § 4). Quem escolhe e renomeia os arquivos é scripts/qa/eua-a10p-capturas-de-loja.sh.
    const seenId = id => `- assertVisible:\n    id: ${id}`;
    files.set('loja.yaml', flow('capturas de loja em en-US', [...launch('en-US', true).slice(0, -2), '- tapOn:\n    id: welcome-continue'], [
      ...store.lesson, '- tapOn:\n    id: lesson-summary-continue', seenId('journey-trail'), '- waitForAnimationToEnd:\n    timeout: 5000', '- takeScreenshot: loja-01-path',
      ...store.next, "- assertVisible: 'Step 1 of .*'", '- takeScreenshot: loja-02-lesson',
      ...store.formats,
      // Por link, sem relançar: relançado, o dev client cobre o topo com a faixa "Downloading 100%".
      ...openLink('radiantapp://profile'), seenId('profile-identity-text'), '- waitForAnimationToEnd:\n    timeout: 5000', '- takeScreenshot: loja-06-profile',
    ]));
  } finally { setActiveLocale('pt-BR'); }
  return files;
}

async function main() {
  const files = await renderQaFlows();
  if (process.argv.includes('--check')) {
    const stale = [];
    for (const [name, content] of files) if (await readFile(path.join(OUTPUT, name), 'utf8').catch(() => null) !== content) stale.push(name);
    if (stale.length) throw new Error(`eua-a9-flows-stale: rode node scripts/qa/eua-a9-flows.mjs\n${stale.map(name => `  - ${name}`).join('\n')}`);
  } else {
    await mkdir(OUTPUT, { recursive: true });
    for (const [name, content] of files) await writeFile(path.join(OUTPUT, name), content, 'utf8');
  }
  process.stdout.write(`${JSON.stringify({ ok: true, files: [...files.keys()] })}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch(error => { process.stderr.write(`${error.message}\n`); process.exitCode = 1; });
