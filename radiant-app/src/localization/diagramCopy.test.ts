import { DIAGRAMS } from '../ui/diagrams/diagramRegistry';
import { diagramAlt, diagramAltEnUS } from './diagramCopy';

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

test('em pt-BR a descrição é a do próprio diagrama, sem mudança', () => {
    for (const spec of Object.values(DIAGRAMS)) expect(diagramAlt(spec, 'pt-BR')).toBe(spec.alt);
    expect(diagramAlt(DIAGRAMS['tubo-raios-x'], 'en-US')).toBe(diagramAltEnUS['tubo-raios-x']);
});
