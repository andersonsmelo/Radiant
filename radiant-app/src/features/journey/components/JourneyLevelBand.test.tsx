import React from 'react';
import { StyleSheet, View } from 'react-native';
import { render, screen, within } from '@testing-library/react-native';

import { JourneyLevelBand } from './JourneyLevelBand';

jest.mock('@expo/vector-icons/MaterialIcons', () => 'MaterialIcons');

describe('JourneyLevelBand — o cadeado diz o que abre a trilha', () => {
  // Visto no simulador em 2026-10-16: "BLOQUEADO · Radiação, Modalidades e
  // Equipamento", sem nada que dissesse ao aluno o que fazer.
  it('trilha fechada nomeia a trilha que precisa ser concluída', () => {
    render(
      <JourneyLevelBand
        trackId="t2"
        trackTitle="Radiação, Modalidades e Equipamento"
        unlocked={false}
        previousTrackTitle="Fundamentos de Radiologia"
      />,
    );

    expect(screen.getByText('Abre ao concluir Fundamentos de Radiologia')).toBeTruthy();
    expect(
      screen.getByLabelText(
        'Bloqueado: Radiação, Modalidades e Equipamento. Abre ao concluir Fundamentos de Radiologia.',
      ),
    ).toBeTruthy();
  });

  it('trilha aberta não carrega a dica do cadeado', () => {
    render(
      <JourneyLevelBand
        trackId="t2"
        trackTitle="Radiação, Modalidades e Equipamento"
        unlocked
        previousTrackTitle="Fundamentos de Radiologia"
      />,
    );

    expect(screen.queryByText(/Abre ao concluir/u)).toBeNull();
  });

  // Visto em es, 2026-12-23: sem encolher, a coluna somava o cadeado à largura máxima e o texto saía do cartão.
  it('a coluna de texto cede ao cadeado a largura do cartão', () => {
    render(<JourneyLevelBand trackId="t2" trackTitle="Título" unlocked={false} previousTrackTitle="Anterior" />);

    const columns = screen.UNSAFE_getAllByType(View).filter(view => within(view).queryByText('Bloqueado'));
    expect(StyleSheet.flatten(columns.at(-1)!.props.style)).toMatchObject({ flexShrink: 1 });
    // Na coluna mais estreita há título de três linhas: um teto de linhas o cortaria com reticências.
    expect(screen.getByText('Título').props.numberOfLines).toBeUndefined();
  });
});
