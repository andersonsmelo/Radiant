import { createHash } from 'node:crypto';
import pendingMigration from './copyBoundaryPending.json';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { catalogs } from './catalog';

const source = path.resolve(__dirname, '..');
const summaryPhraseModule = 'features/quiz/constants/lessonSummaryPhrases.ts';
const uiFolders = ['first-run', 'subscription'].flatMap(feature =>
    ['components', 'screens'].map(folder => path.join(source, 'features', feature, folder)));
const uiFiles = [
    ...uiFolders.flatMap(folder => readdirSync(folder)
        .filter(name => /(?<!\.(?:test|stories))\.tsx?$/.test(name))
        .map(name => path.join(folder, name))),
    path.join(source, 'features/conversion/components/PlanComparison.tsx'),
    path.join(source, 'features/conversion/planComparison.ts'),
];
const catalogKeys = new Set(Object.keys(catalogs['pt-BR']));
const identifiers = new Set([
    'first-run', 'first-run-v1', 'slide-1', 'slide-2', 'slide-3', 'completed', 'skipped', 'ios',
    'none', 'pending', 'unlimited', 'expired', 'annual', 'monthly', 'available', 'store-unavailable',
    'purchased', 'restored', 'nothing-to-restore', 'failed', 'cancelled', 'shown', 'manage-failed',
    'screen_opened', 'purchase_started', 'purchase_completed', 'neutral', 'gold', 'galaxy', 'secondary', 'ghost',
    'currency', 'numeric', '2-digit', 'number', 'string', 'pt-BR', 'one', 'web', '_blank', 'header', 'button', 'radio', 'radiogroup', 'progressbar', 'link', 'no-hide-descendants',
    'plan-card-lip', 'chevron.right', 'terms', 'privacy',
]);

function violations(file: string, contents: string): string[] {
    const ast = ts.createSourceFile(file, contents, ts.ScriptTarget.Latest, true);
    const found: string[] = [];
    function inspect(node: ts.Node) {
        if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node) || ts.isTypeNode(node)) return;
        if (ts.isCallExpression(node) && /^(?:StyleSheet\.create|console\.(?:log|warn|error))$/.test(node.expression.getText(ast))) return;
        if (ts.isJsxAttribute(node) && /^(?:testID|key|accessibilityRole|importantForAccessibility|pointerEvents|variant|state|size|tone|name)$/.test(node.name.getText(ast))) return;
        const text = ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isJsxText(node)
            ? node.text.trim()
            : ts.isTemplateExpression(node) ? [node.head.text, ...node.templateSpans.map(s => s.literal.text)].join(' ').trim() : '';
        const constructorKey = ts.isPropertyAssignment(node.parent) && node.parent.name === node;
        const copyKey = ts.isStringLiteral(node) && catalogKeys.has(text);
        const reactRemountKey = ts.isTemplateExpression(node) && /^(?:loading|title|detail)-$/.test(node.head.text);
        const technical = !ts.isJsxText(node) && (identifiers.has(text) || copyKey || reactRemountKey);
        if (/\p{L}/u.test(text) && !constructorKey && !technical) {
            const { line } = ast.getLineAndCharacterOfPosition(node.getStart(ast));
            found.push(`${path.relative(source, file)}:${line + 1} ${text}`);
        }
        ts.forEachChild(node, inspect);
    }
    ts.forEachChild(ast, inspect);
    return found;
}

test('reprova texto em JSX, labels, variáveis e templates no piloto', () => {
    expect(violations('example.tsx', `const warning = 'Try again';
        const view = <Text accessibilityLabel="Loading plans">Welcome {\`Plan \${id}\`}</Text>;`)).toHaveLength(4);
    expect(violations('example.tsx', '<Text testID="lesson">{t("welcomeGreeting", {appName})}</Text>')).toEqual([]);
});

test('primeiro uso e assinatura obtêm a copy de interface do catálogo', () => {
    expect(uiFiles.flatMap(file => violations(file, readFileSync(file, 'utf8')))).toEqual([]);
});

// The partial A3 migration freezes outstanding literals by file and by
// content. A new literal cannot hide behind a legacy count or a shifted line.
const productionExclusions = [
    { pattern: /(?:^|\/)(?:__tests__|__mocks__|fixtures|test-utils|test)(?:\/|$)|\.(?:test|spec|stories|bench)\.[cm]?tsx?$|\.d\.ts$/, reason: 'Test, benchmark, and Storybook support is not app interface.' },
    { pattern: /^localization\//, reason: 'This directory owns the bilingual copy and the original license text.' },
    { pattern: /^ui\/diagrams\/specs\//, reason: 'pt-BR source of each diagram description (`alt`), generated with the figure. DiagramView reads it through diagramCopy.ts, and diagramCopy.test.ts requires an en-US description for every diagram.' },
    { pattern: /^features\/student-checkpoints\/batches\//, reason: 'Generated lesson payload and source credit data. Lesson language is EUA-A4 and later.' },
    { pattern: /^data\/(?:lessons\.ts|ai-lessons\.ts|journey\/defaultBlocks\.ts)$/, reason: 'Authored teaching content, not interface chrome.' },
    { pattern: /^app\/(?:dev-console|telemetry)\.tsx$/, reason: 'Dev/homologation routes gated off in production (SHOW_DEV_TOOLS and ENABLE_TELEMETRY_DEBUG_SCREEN are false).' },
    { pattern: /^features\/dev-console\//, reason: 'Developer console UI is unreachable in production (SHOW_DEV_TOOLS is false).' },
    { pattern: /^features\/telemetry\/screens\/TelemetryDebugScreen\.tsx$/, reason: 'Telemetry debug screen is unreachable in production (ENABLE_TELEMETRY_DEBUG_SCREEN is false).' },
    { pattern: /^features\/telemetry\/services\/AppStoreOpsService\.ts$/, reason: 'The War Room export is consumed only by the gated telemetry debug screen.' },
    { pattern: /^features\/editorial-preview\//, reason: 'Local editorial preview lab is gated by __DEV__ and EXPO_PUBLIC_RADIANT_EDITORIAL_PREVIEW=1, unreachable in production.' },
    { pattern: /^features\/curriculum-v3\/(?:hybrid-l1|l1-body-reference|l2-slicing-space)\//, reason: 'Unshipped V3 pilot previews/screens (app/licao-hibrida.tsx returns ContentUpdatedScreen), unreachable in production.' },
    { pattern: /^features\/progress\/services\/IosHomologationService\.ts$/, reason: 'Homologation local-state reset helper imported only by DevConsoleScreen, unreachable in production.' },
];

const copyPositions = new Set([
    'accessibilityLabel', 'accessibilityHint', 'accessibilityValue', 'accessibilityActions',
    'title', 'tabBarLabel', 'label', 'body', 'caption', 'subtitle', 'eyebrow', 'placeholder',
    'message', 'description', 'detail', 'heading', 'hint', 'alt', 'buttonText',
]);

const technicalCopy = [
    { pattern: /^(?:XP|iCloud|Game Center|Sentry|ID|URL|JSON|OK|mAs|kVp|mA|mm|cm|ms|s|h|min|d)$/u, reason: 'Product names, units, and invariant abbreviations.' },
    { pattern: /^(?:[a-z]+:)?\/\/|^\/?[\w.]+(?:[/_.-][\w.]+)+$|^\/\([^/]+\)(?:\/|$)/u, reason: 'URLs, route names, and internal identifiers are language-independent.' },
];

const nonCopyValues = [
    { file: 'features/push/personalized/composeReminder.ts', values: ['Profa. Lia', 'revisao'], reason: 'Stable voice and preference IDs. The displayed name comes from pushVoiceLia.' },
    { file: 'features/settings/screens/ImageCreditsScreen.tsx', values: ['Domínio público', 'illustration', 'radiograph', 'e'], reason: 'Source-license discriminator, credit kinds, and the " e " delimiter that joins two source URLs in the generated registry. UI output comes from creditsCopy.' },
    { file: 'features/decorations/components/DecorationArt.tsx', values: ['cometa'], reason: 'Shape ID in the SVG renderer.' },
    { file: 'features/journey/components/JourneyMedal.tsx', values: ['checkpoint', 'lesson', 'review', 'reward'], reason: 'Node types used to choose icons and styles, not labels.' },
    { file: 'features/progress/components/AccountSyncCard.tsx', values: ['error', 'success', 'warning'], reason: 'Visual status tones for styling; displayed copy comes from useCopy().' },
    { file: 'features/lesson-flow/renderers/MultipleChoiceStepRenderer.tsx', values: ['correct', 'dimmed', 'idle', 'incorrect', 'selected'], reason: 'ChoiceOptionState visual discriminators, not displayed text.' },
    { file: 'features/checkpoint/screens/CheckpointScreen.tsx', values: ['attempt:assessment:', 'operation:assessment:'], reason: 'Internal idempotency and attempt ID prefixes, not displayed text.' },
    { file: 'features/student-checkpoints/EditorialWideContract.ts', values: ['imageRef', 'labels', 'points', 'prompt'], reason: 'Schema field names used in structural validation.' },
    { file: 'features/subscription/StoreKit2Adapter.ts', values: ['unrecoverable'], reason: 'Internal StoreKit error code.' },
    { file: 'features/bench/BenchControlRow.tsx', values: ['decrement', 'increment'], reason: 'React Native accessibilityAction names, not displayed text.' },
    { file: 'features/bench/ExposureImage.tsx', values: ['o Skia não compilou o SkSL ( )', 'o Skia não compilou o SkSL (Make devolveu null)'], reason: 'Internal Skia shader diagnostic strings.' },
    { file: 'ui/illustrations/ThemeIllustration.tsx', values: ['nenhum Lottie registrado em illustrationAssets', 'o Skottie não montou o JSON', 'o Skottie não montou o JSON ( )'], reason: 'Internal Skottie runtime diagnostic strings.' },
    { file: 'ui/characters/PixelBody.tsx', values: ['L , Q , , Z', 'M , Q , ,'], reason: 'SVG path data.' },
    { file: 'ui/characters/PixelFace.tsx', values: ['M Q'], reason: 'SVG path data.' },
    { file: 'ui/components/MissionIcons.tsx', values: ['M24 12.5 A11.5 11.5 0 1 0 24 35.5 A11.5 11.5 0 1 0 24 12.5 Z M24 19 A5 5 0 1 0 24 29 A5 5 0 1 0 24 19 Z', 'M24 17 C20 14.5 16 14 12.5 14.5 V31 C16 30.5 20 31 24 33.5 C28 31 32 30.5 35.5 31 V14.5 C32 14 28 14.5 24 17 Z M24 17 V33.5'], reason: 'SVG path data.' },
];

const nonCopyArrays = [
    { file: 'features/gamification/services/levelFromXp.ts', name: 'LEVEL_TITLES', reason: 'Legacy service values. LevelBadge renders profileLevel* from the catalog and DecorationsService only reads the level number.' },
    { file: 'ui/characters/cast/castLooks.ts', name: 'identity', reason: 'Character design metadata checked by tests. CastAvatar renders the shapes and does not read identity.' },
];

function filesIn(folder: string): string[] {
    return readdirSync(folder, { withFileTypes: true }).flatMap(entry => {
        const file = path.join(folder, entry.name);
        if (entry.isDirectory()) return filesIn(file);
        return /\.tsx?$/.test(file) ? [file] : [];
    });
}

function visibleLiterals(file: string, contents: string): string[] {
    const ast = ts.createSourceFile(file, contents, ts.ScriptTarget.Latest, true);
    const literals: string[] = [];
    function visit(node: ts.Node) {
        if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node) || ts.isTypeNode(node)) return;
        if (ts.isCallExpression(node) && /^(?:StyleSheet\.create|console\.\w+|new Error)$/.test(node.expression.getText(ast))) return;
        if (ts.isJsxAttribute(node) && !copyPositions.has(node.name.getText(ast))) return;
        if (ts.isPropertyAssignment(node.parent) && node.parent.name === node) return;
        if (ts.isLiteralExpression(node) || ts.isJsxText(node) || ts.isTemplateExpression(node)) {
            const text = (ts.isTemplateExpression(node)
                ? [node.head.text, ...node.templateSpans.map(span => span.literal.text)].join(' ')
                : node.text).replace(/\s+/g, ' ').trim();
            const parent = node.parent;
            const under = (candidate: ts.Node, predicate: (value: ts.Node) => boolean): boolean => {
                for (let current: ts.Node | undefined = candidate; current && current !== ast; current = current.parent) {
                    if (predicate(current)) return true;
                }
                return false;
            };
            const discriminator = ts.isBinaryExpression(parent)
                && [ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.EqualsEqualsEqualsToken,
                    ts.SyntaxKind.ExclamationEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken].includes(parent.operatorToken.kind);
            const nonCopy = nonCopyValues.some(entry => entry.file === file && entry.values.includes(text));
            const visible = ts.isJsxText(node)
                || under(parent, value => ts.isJsxExpression(value) || ts.isJsxAttribute(value))
                || under(parent, value => ts.isPropertyAssignment(value) && copyPositions.has(value.name.getText(ast).replace(/^['"]|['"]$/g, '')))
                || under(parent, value => ts.isCallExpression(value)
                    && /^(?:Alert\.alert|AccessibilityInfo\.announceForAccessibility|setFeedback|setPersistenceError)$/.test(value.expression.getText(ast)));
            const arrayOwner = ts.isArrayLiteralExpression(parent) ? parent.parent : undefined;
            const arrayName = arrayOwner && (ts.isVariableDeclaration(arrayOwner) || ts.isPropertyAssignment(arrayOwner))
                ? arrayOwner.name.getText(ast) : undefined;
            const arrayProse = arrayOwner !== undefined && /[\p{L}]\s+[\p{L}]/u.test(text)
                && !nonCopyArrays.some(entry => entry.file === file && entry.name === arrayName);
            const localProse = file === summaryPhraseModule || arrayProse
                || /[\p{L}][\s.,!?;:]+[\p{L}]|[áéíóúãõçâêôà]/iu.test(text)
                && (/\.tsx$/.test(file)
                    || /(?:copy|messages|phrases|unlocks|reminder|state|titles|week|feedbackFor|castRegistry|castExpressions|lessonCombo)\.ts$/i.test(file));
            const machineValue = ts.isTemplateExpression(node)
                && /^(?:[a-z0-9.-]+-|\+[0-9]*|\(.*?)$/u.test(node.head.text)
                && !/[\p{L}][\s.,!?;:]+[\p{L}]/u.test(text);
            if (/\p{L}/u.test(text) && (visible || localProse) && !machineValue && !discriminator && !nonCopy
                && !catalogKeys.has(text) && !technicalCopy.some(entry => entry.pattern.test(text))) {
                literals.push(text);
            }
        }
        ts.forEachChild(node, visit);
    }
    ts.forEachChild(ast, visit);
    return literals.sort();
}

test('finds literal copy in JSX, objects, alerts, and accessibility without counting test identifiers', () => {
    const text = `const card = { title: 'My card' };
      Alert.alert('Try again');
      const view = <Text testID="internal-copy" accessibilityLabel="Read the card">Open card</Text>;`;
    expect(visibleLiterals('features/example/Example.tsx', text))
        .toEqual(['My card', 'Open card', 'Read the card', 'Try again']);
});

test('finds prose in TypeScript phrase modules and static arrays outside JSX', () => {
    expect(visibleLiterals(summaryPhraseModule, `const fallback = 'Parabéns!';
      export const summaries = { 3: ['Perfeito. Nenhum erro nesta lição.', 'lessonSummaryThreeStarsPerfect'] };`))
        .toEqual(['Parabéns!', 'Perfeito. Nenhum erro nesta lição.']);
    expect(visibleLiterals('ui/feedback/encouragement.ts', `export const feedback = ['Keep going.', 'success', 'curriculum:legacy', 'ra|di|a|ção'];`))
        .toEqual(['Keep going.']);
});

test('scans production src and rejects literal copy outside the recorded pending migration', () => {
    const findings = Object.fromEntries(filesIn(source).sort().flatMap(file => {
        const relative = path.relative(source, file).split(path.sep).join('/');
        if (productionExclusions.some(entry => entry.pattern.test(relative))) return [];
        const matches = visibleLiterals(relative, readFileSync(file, 'utf8'));
        if (matches.length && process.env.EUA_A3_COPY_DETAILS === '1') {
            process.stdout.write(`EUA_A3_COPY_DETAIL ${JSON.stringify([relative, matches])}\n`);
        }
        return matches.length === 0 ? [] : [[relative, {
            count: matches.length,
            sha256: createHash('sha256').update(JSON.stringify(matches)).digest('hex'),
        }] as const];
    }));
    if (process.env.EUA_A3_PRINT_COPY === '1') {
        process.stdout.write(`EUA_A3_COPY_START\n${JSON.stringify(findings, null, 2)}\nEUA_A3_COPY_END\n`);
        return;
    }
    expect(findings).toEqual(pendingMigration);
});
