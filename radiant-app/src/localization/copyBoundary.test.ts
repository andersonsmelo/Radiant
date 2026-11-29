import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { catalogs } from './catalog';

const source = path.resolve(__dirname, '..');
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
