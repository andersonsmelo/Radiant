import { DIAGRAMS } from '../ui/diagrams/diagramRegistry';
import { RTG_ANIMATIONS } from '../features/student-checkpoints/batches/rtgAnimations';
import { RTG_2026_BATCHES } from '../features/student-checkpoints/batches';
import { diagramAlt, diagramAltEnUS, videoAlt } from './diagramCopy';

test('todo diagrama do registro tem descrição própria em inglês, e nenhuma sobra', () => {
    expect(Object.keys(diagramAltEnUS).sort()).toEqual(Object.keys(DIAGRAMS).sort());
    for (const spec of Object.values(DIAGRAMS)) {
        const alt = diagramAltEnUS[spec.id];
        expect({ id: spec.id, filled: Boolean(alt?.trim()), samePt: alt === spec.alt })
            .toEqual({ id: spec.id, filled: true, samePt: false });
    }
});

test('a descrição em inglês não carrega acento nem palavra do português', () => {
    const portuguese = /[áàâãéêíóôõúç]|\b(?:com|para|uma|dois|duas|três|esquerda|direita|frente|corte|osso|feixe|paciente)\b/i;
    expect(Object.entries(diagramAltEnUS).filter(([, alt]) => portuguese.test(alt))).toEqual([]);
});

test('todo vídeo usado em conceito está no cadastro e tem descrição própria nos três idiomas, e nenhuma sobra', () => {
    const used = [...new Set(RTG_2026_BATCHES.flatMap(batch => batch.activities.flatMap(activity => activity.steps.flatMap(step => (step.kind === 'presentation' && step.payload.video) || []))))].sort();
    expect(used.filter(id => !Object.hasOwn(RTG_ANIMATIONS, id))).toEqual([]);
    for (const alts of Object.values(videoAlt)) expect(Object.keys(alts).filter(id => alts[id].trim()).sort()).toEqual(used);
    for (const id of used) expect(new Set(Object.values(videoAlt).map(alts => alts[id])).size).toBe(3);
});

test('em pt-BR a descrição é a do próprio diagrama, sem mudança', () => {
    for (const spec of Object.values(DIAGRAMS)) expect(diagramAlt(spec, 'pt-BR')).toBe(spec.alt);
    expect(diagramAlt(DIAGRAMS['tubo-raios-x'], 'en-US')).toBe(diagramAltEnUS['tubo-raios-x']);
});
