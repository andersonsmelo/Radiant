import React from 'react';
import { act, fireEvent, screen, waitFor, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { StyleSheet } from 'react-native';
import { renderWithProviders } from '../../test/renderWithProviders';
import RootLayout from '../../app/_layout';
import { AppConfig } from '../../config';
import { BetaService } from '../beta/BetaService';
import { AuthService } from '../auth/AuthService';
import { LessonCatalogService } from '../content/services/LessonCatalogService';
import { SyncQueueService } from '../sync/SyncQueueService';
import { TelemetryService } from '../telemetry/TelemetryService';
import { JourneyProgressService } from '../journey/services/JourneyProgressService';
import { FirstRunService } from './FirstRunService';
import type { ActiveResumeLaunch } from '../student-checkpoints/ActiveCheckpointRuntime';
import { StorageMigrationService } from '../storage-migration/StorageMigrationService';

// O primeiro render deste arquivo monta a árvore inteira do _layout (fontes,
// splash screen, todos os bootstraps). Sob `--no-cache` isso paga o custo
// único de transformar módulos do react-native carregados sob demanda — o
// mesmo padrão documentado em HomeScreen.flow.test.tsx. A folga é ambiental,
// não uma espera por dado: todo mock abaixo é síncrono ou resolve no
// primeiro microtask.
const FIRST_RENDER_TIMEOUT_MS = 4000;

// Esta suíte usa as mensagens de abertura em pt-BR, qualquer que seja
// o locale do processo que hospeda o Jest.
jest.mock('expo-localization', () => ({
  useLocales: () => [{ languageTag: 'pt-BR' }],
  getLocales: () => [{ languageTag: 'pt-BR' }],
}));

jest.mock('@expo-google-fonts/sora', () => ({
  useFonts: () => [true],
  Sora_400Regular: 'Sora_400Regular',
  Sora_500Medium: 'Sora_500Medium',
  Sora_600SemiBold: 'Sora_600SemiBold',
  Sora_700Bold: 'Sora_700Bold',
  Sora_800ExtraBold: 'Sora_800ExtraBold',
}));

jest.mock('expo-splash-screen', () => ({
  preventAutoHideAsync: jest.fn(() => Promise.resolve()),
  hideAsync: jest.fn(() => Promise.resolve()),
}));

jest.mock('expo-router', () => {
  const ReactActual = require('react');
  const { Text } = require('react-native');
  // Só nos importa se o Stack (controle de acesso já liberado, presentação
  // já resolvida) chegou a ser montado — não a árvore real de rotas.
  function StackComponent() {
    return ReactActual.createElement(Text, { testID: 'stack-root' }, 'STACK');
  }
  function StackScreenStub() {
    return null;
  }
  StackComponent.Screen = StackScreenStub;
  return {
    router: { replace: jest.fn() },
    Stack: StackComponent,
  };
});

jest.mock('../../ui/accessibility/useReducedMotionPreference', () => ({
  useReducedMotionPreference: () => false,
}));

jest.mock('../telemetry/bootstrap', () => ({
  initializeObservability: jest.fn(),
  wrapRootWithObservability: (Component: unknown) => Component,
}));

// `__DEV__` é sempre `true` sob jest-expo, então `AppConfig.SHOW_DEV_TOOLS`
// real é sempre `true` e `shouldEnforceBetaGate` real nunca fica `true` na
// suíte — o ramo do beta gate ficaria estruturalmente inalcançável. Mockar o
// módulo de config inteiro (só os dois campos que `_layout.tsx` lê) é o que
// permite construir os dois estados de propósito.
jest.mock('../../config', () => ({
  AppConfig: { APP_ENV: 'development', ENABLE_BETA_GATE: false, SHOW_DEV_TOOLS: true },
}));

const mockInspectLaunch: jest.Mock<Promise<ActiveResumeLaunch>, []> = jest.fn(
  () => Promise.resolve({ kind: 'none' }),
);
jest.mock('../student-checkpoints/ActiveCheckpointRuntime', () => ({
  getNativeActiveCheckpointRuntime: jest.fn(() => ({ inspectLaunch: mockInspectLaunch })),
}));

jest.mock('../student-checkpoints/mode', () => ({
  resolveStudentCheckpointRuntimeMode: jest.fn(() => 'off'),
}));

jest.mock('../student-checkpoints/storage', () => ({
  warmNativeStorage: jest.fn(() => Promise.resolve()),
}));

jest.mock('../beta/BetaService', () => ({
  BetaService: { checkAccess: jest.fn(() => Promise.resolve(true)) },
}));

// Dublê do gate: o que importa aqui é só se ele chegou a ser montado, não a
// UI real de código de convite — essa tem sua própria cobertura.
jest.mock('../beta/screens/BetaGateScreen', () => {
  const ReactActual = require('react');
  const { Text } = require('react-native');
  function BetaGateScreenStub() {
    return ReactActual.createElement(Text, { testID: 'beta-gate' }, 'BETA_GATE_STUB');
  }
  return { __esModule: true, default: BetaGateScreenStub };
});

jest.mock('../auth/AuthService', () => ({
  AuthService: { bootstrap: jest.fn(() => Promise.resolve()) },
}));

jest.mock('../subscription/SubscriptionService', () => ({
  subscriptionService: { refresh: jest.fn(), watchStoreUpdates: jest.fn() },
}));

jest.mock('../progress-sync/ProgressSyncService', () => ({
  progressSyncService: {
    restoreOnLaunch: jest.fn(),
    // A orquestração da abertura também lê o estado e mede a existência
    // física da chave; sem eles o dublê falharia nessas chamadas e o erro
    // ficaria escondido no `catch` de cada etapa.
    getState: jest.fn(),
    temEstadoPersistido: jest.fn(),
  },
}));

jest.mock('../storage-migration/StorageMigrationService', () => ({
  StorageMigrationService: {
    migrateToV14: jest.fn(() => Promise.resolve({ status: 'unchanged' })),
  },
}));

jest.mock('../content/services/LessonCatalogService', () => ({
  LessonCatalogService: { bootstrap: jest.fn(() => Promise.resolve()) },
}));

jest.mock('../sync/SyncQueueService', () => ({
  SyncQueueService: { flush: jest.fn(() => Promise.resolve()) },
}));

jest.mock('../telemetry/TelemetryService', () => ({
  TelemetryService: {
    track: jest.fn(() => Promise.resolve()),
    captureError: jest.fn(() => Promise.resolve()),
  },
}));

jest.mock('../journey/services/JourneyProgressService', () => ({
  JourneyProgressService: {
    bootstrap: jest.fn(() => Promise.resolve()),
  },
}));

jest.mock('./FirstRunService', () => ({
  FirstRunService: {
    bootstrap: jest.fn(() => Promise.resolve()),
    shouldShowWelcome: jest.fn(() => false),
    markStepViewed: jest.fn(),
    markSeen: jest.fn(() => Promise.resolve()),
  },
}));

// Dublê da apresentação real: ela já tem sua própria suíte
// (WelcomeFlowScreen.flow.test.tsx) cobrindo navegação entre telas, avisos e
// motivos de saída. Aqui só precisamos de um jeito de disparar `onFinish`
// para testar o que o _layout faz com o resultado — não repetir aquela
// cobertura.
jest.mock('./screens/WelcomeFlowScreen', () => {
  const ReactActual = require('react');
  const { Pressable, Text, View } = require('react-native');
  function WelcomeFlowScreenStub({ onFinish }: { onFinish: (reason: string, step: number) => void }) {
    return ReactActual.createElement(
      View,
      null,
      ReactActual.createElement(
        Pressable,
        { testID: 'welcome-finish', onPress: () => onFinish('completed', 1) },
        ReactActual.createElement(Text, null, 'WELCOME_STUB'),
      ),
      ReactActual.createElement(
        Pressable,
        { testID: 'welcome-skip', onPress: () => onFinish('skipped', 1) },
        ReactActual.createElement(Text, null, 'SKIP_STUB'),
      ),
    );
  }
  return {
    __esModule: true,
    default: WelcomeFlowScreenStub,
  };
});

const LESSON_NODE = {
  id: 'node:lesson-1',
  unitId: 'unit-1',
  type: 'lesson',
  title: 'Primeira lição',
  blockId: 'block:lesson-1:intro',
  status: 'available',
} as const;

function snapshotWith(nextRecommendedNode: unknown) {
  return { nextRecommendedNode } as Awaited<ReturnType<typeof JourneyProgressService.bootstrap>>;
}

// A partida passou a hidratar a jornada de propósito (ver "só restaura o backup
// depois de a jornada hidratar"), então a contagem CRUA de `bootstrap` deixou de
// isolar o caminho de saída das boas-vindas — havia duas origens somadas no
// mesmo número. Os casos da saída medem o delta a partir do toque: o que eles
// garantem é a consulta feita pela saída, e essa garantia continua exata.
function journeyBootstrapCalls(): number {
  return (JourneyProgressService.bootstrap as jest.Mock).mock.calls.length;
}

describe('gate de abertura em RootLayout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Baseline determinística: `clearAllMocks` zera as chamadas mas não
    // desfaz `mockReturnValue`/`mockResolvedValue`/atribuições diretas
    // herdadas de um teste anterior. Reatribuir aqui evita que o cenário de
    // um caso vaze para o próximo (ex.: `shouldShowWelcome` continuar `true`,
    // ou o beta gate continuar reforçado, num teste que não pediu isso).
    AppConfig.ENABLE_BETA_GATE = false;
    AppConfig.SHOW_DEV_TOOLS = true;
    (BetaService.checkAccess as jest.Mock).mockResolvedValue(true);
    (AuthService.bootstrap as jest.Mock).mockResolvedValue(undefined);
    (StorageMigrationService.migrateToV14 as jest.Mock).mockResolvedValue({ status: 'unchanged' });
    (LessonCatalogService.bootstrap as jest.Mock).mockResolvedValue(undefined);
    (jest.requireMock('../subscription/SubscriptionService').subscriptionService.refresh as jest.Mock)
      .mockResolvedValue({ kind: 'none' });
    (jest.requireMock('../subscription/SubscriptionService').subscriptionService.watchStoreUpdates as jest.Mock)
      .mockImplementation(() => () => undefined);
    (jest.requireMock('../progress-sync/ProgressSyncService').progressSyncService.restoreOnLaunch as jest.Mock)
      .mockResolvedValue({ enabled: false, decided: false, lastBackupAt: null, lastError: null });
    (jest.requireMock('../progress-sync/ProgressSyncService').progressSyncService.getState as jest.Mock)
      .mockResolvedValue({ enabled: false, decided: false, lastBackupAt: null, lastError: null });
    (jest.requireMock('../progress-sync/ProgressSyncService').progressSyncService.temEstadoPersistido as jest.Mock)
      .mockResolvedValue(false);
    (SyncQueueService.flush as jest.Mock).mockResolvedValue(undefined);
    (TelemetryService.track as jest.Mock).mockResolvedValue(undefined);
    (TelemetryService.captureError as jest.Mock).mockResolvedValue(undefined);
    (FirstRunService.bootstrap as jest.Mock).mockResolvedValue(undefined);
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(false);
    (FirstRunService.markSeen as jest.Mock).mockResolvedValue(undefined);
    (JourneyProgressService.bootstrap as jest.Mock).mockResolvedValue(snapshotWith(LESSON_NODE));
    (router.replace as jest.Mock).mockImplementation(() => undefined);
    mockInspectLaunch.mockResolvedValue({ kind: 'none' });
  });

  // O modo deste ambiente de teste é `off`, e é justamente aí que a guarda morde.
  // Medido em 2026-08-10: como `inspectLaunch` em `off` retorna antes de tocar o
  // store, só o lado `active` pagava a resolução do módulo de storage — 177 a
  // 622 ms num Dev Client — e o delta de `first_frame` media essa assimetria em vez
  // do kernel, que custa menos de 2 ms. O aquecimento só serve se acontecer nos
  // DOIS modos; condicioná-lo ao modo ativo recriaria a assimetria com aparência de
  // otimização.
  it('aquece a resolução do módulo de storage no bootstrap mesmo com o kernel em off', async () => {
    const { warmNativeStorage } = jest.requireMock('../student-checkpoints/storage');

    renderWithProviders(<RootLayout />);
    await waitFor(() => expect(warmNativeStorage).toHaveBeenCalled());
  });

  it('conclui a migração antes de iniciar serviços e boas-vindas', async () => {
    let releaseMigration: (() => void) | undefined;
    (StorageMigrationService.migrateToV14 as jest.Mock).mockReturnValue(
      new Promise(resolve => {
        releaseMigration = () => resolve({ status: 'migrated' });
      }),
    );

    renderWithProviders(<RootLayout />);

    expect(AuthService.bootstrap).not.toHaveBeenCalled();
    expect(FirstRunService.bootstrap).not.toHaveBeenCalled();

    releaseMigration?.();

    await waitFor(() => expect(screen.getByTestId('stack-root')).toBeTruthy());
    expect(StorageMigrationService.migrateToV14).toHaveBeenCalledTimes(1);
    expect(AuthService.bootstrap).toHaveBeenCalledTimes(1);
  });

  it('relê o direito de uso e tenta restaurar o backup depois da migração, e uma falha neles não bloqueia o Stack', async () => {
    const { subscriptionService } = jest.requireMock('../subscription/SubscriptionService');
    const { progressSyncService } = jest.requireMock('../progress-sync/ProgressSyncService');
    subscriptionService.refresh.mockRejectedValue(new Error('loja fora'));
    progressSyncService.restoreOnLaunch.mockRejectedValue(new Error('nuvem fora'));
    let releaseMigration: (() => void) | undefined;
    (StorageMigrationService.migrateToV14 as jest.Mock).mockReturnValue(
      new Promise(resolve => {
        releaseMigration = () => resolve({ status: 'unchanged' });
      }),
    );

    renderWithProviders(<RootLayout />);
    expect(subscriptionService.refresh).not.toHaveBeenCalled();
    expect(progressSyncService.restoreOnLaunch).not.toHaveBeenCalled();

    releaseMigration?.();

    expect(await screen.findByTestId('stack-root')).toBeTruthy();
    expect(subscriptionService.refresh).toHaveBeenCalledWith(expect.any(Number));
    expect(progressSyncService.restoreOnLaunch).toHaveBeenCalledWith(expect.any(Number), expect.any(Function));
    expect(TelemetryService.captureError).not.toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ phase: 'root_layout_bootstrap' }));
  });

  // Task 8, fatia 2: o nativo escuta `Transaction.updates` desde a criação do
  // módulo; a abertura só liga o aviso à releitura do direito. Depois da
  // migração, porque a releitura grava o cache da assinatura.
  it('passa a reler a assinatura a cada aviso da loja, só depois da migração e uma vez', async () => {
    const { subscriptionService } = jest.requireMock('../subscription/SubscriptionService');
    let releaseMigration: (() => void) | undefined;
    (StorageMigrationService.migrateToV14 as jest.Mock).mockReturnValue(
      new Promise(resolve => {
        releaseMigration = () => resolve({ status: 'unchanged' });
      }),
    );

    renderWithProviders(<RootLayout />);
    expect(subscriptionService.watchStoreUpdates).not.toHaveBeenCalled();

    releaseMigration?.();

    expect(await screen.findByTestId('stack-root')).toBeTruthy();
    expect(subscriptionService.watchStoreUpdates).toHaveBeenCalledTimes(1);
    expect(subscriptionService.watchStoreUpdates).toHaveBeenCalledWith(expect.any(Function));
  });

  it('para de escutar a loja quando o layout desmonta', async () => {
    const { subscriptionService } = jest.requireMock('../subscription/SubscriptionService');
    const parar = jest.fn();
    subscriptionService.watchStoreUpdates.mockImplementation(() => parar);

    const { unmount } = renderWithProviders(<RootLayout />);
    expect(await screen.findByTestId('stack-root')).toBeTruthy();
    unmount();

    expect(parar).toHaveBeenCalledTimes(1);
  });

  it('falha ao ligar a escuta da loja não bloqueia a abertura', async () => {
    const { subscriptionService } = jest.requireMock('../subscription/SubscriptionService');
    subscriptionService.watchStoreUpdates.mockImplementation(() => {
      throw new Error('módulo da loja fora');
    });
    jest.spyOn(console, 'error').mockImplementation(() => undefined);

    renderWithProviders(<RootLayout />);

    expect(await screen.findByTestId('stack-root')).toBeTruthy();
    expect(TelemetryService.captureError).not.toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ phase: 'root_layout_bootstrap' }));
  });

  // §9 do handoff de CloudKit: o restore depende da jornada já hidratada.
  // `LocalProgressAdapter.applyJourney` só mescla trilhas que já existem no
  // storage local; quando `JOURNEY_PROGRESS` ainda não foi escrito ele devolve
  // sem aplicar nada, e o progresso restaurado some sem erro e sem log. Numa
  // instalação nova — exatamente o caso em que o backup existe para servir — a
  // jornada só hidratava quando alguma tela pedia, bem depois da partida. A
  // ordem aqui é dependência real, não atraso: nada de timer, o restore
  // encadeia depois da hidratação.
  it('só restaura o backup depois de a jornada hidratar', async () => {
    const { progressSyncService } = jest.requireMock('../progress-sync/ProgressSyncService');
    let releaseJourney: (() => void) | undefined;
    (JourneyProgressService.bootstrap as jest.Mock).mockReturnValue(
      new Promise(resolve => {
        releaseJourney = () => resolve(snapshotWith(LESSON_NODE));
      }),
    );

    renderWithProviders(<RootLayout />);

    await waitFor(() => expect(JourneyProgressService.bootstrap).toHaveBeenCalled());
    expect(progressSyncService.restoreOnLaunch).not.toHaveBeenCalled();

    releaseJourney?.();

    await waitFor(() =>
      expect(progressSyncService.restoreOnLaunch).toHaveBeenCalledWith(expect.any(Number), expect.any(Function)),
    );
  });

  it('abre o app e informa a recuperação sem bloquear o modo local', async () => {
    (StorageMigrationService.migrateToV14 as jest.Mock).mockResolvedValue({
      status: 'started-clean-with-warning',
      warning: 'Não encontramos uma cópia segura. O Radiant iniciou um progresso local novo.',
    });

    renderWithProviders(<RootLayout />);

    expect(await screen.findByTestId('stack-root')).toBeTruthy();
    expect(screen.getByText(
      'Pixel: Não encontramos uma cópia segura. O Radiant iniciou um progresso local novo.',
    )).toBeTruthy();
  });

  it('só mostra o progresso detalhado quando a migração ultrapassa um segundo', async () => {
    let releaseMigration: (() => void) | undefined;
    (StorageMigrationService.migrateToV14 as jest.Mock).mockReturnValue(
      new Promise(resolve => {
        releaseMigration = () => resolve({ status: 'migrated' });
      }),
    );

    renderWithProviders(<RootLayout />);
    expect(screen.queryByText('Organizando seu progresso…')).toBeNull();

    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 1050));
    });
    expect(await screen.findByText('Organizando seu progresso…')).toBeTruthy();

    releaseMigration?.();
    await waitFor(() => expect(screen.getByTestId('stack-root')).toBeTruthy());
  });

  it('oferece CTA explícito antes de navegar para uma retomada ativa', async () => {
    mockInspectLaunch.mockResolvedValue({
      kind: 'offer',
      checkpointId: 'checkpoint-lesson',
      surface: 'lesson',
      cursorId: 'step-2',
      target: {
        kind: 'route',
        pathname: '/learn',
        params: {
          nodeId: 'node:lesson-1',
          blockId: 'block:lesson-1:intro',
          resumeCheckpointId: 'checkpoint-lesson',
          resumeCursorId: 'step-2',
        },
      },
    });

    renderWithProviders(<RootLayout />);

    const resume = await screen.findByLabelText('Retomar estudo', {}, { timeout: FIRST_RENDER_TIMEOUT_MS });
    expect(router.replace).not.toHaveBeenCalled();
    expect(screen.queryByTestId('stack-root')).toBeNull();

    fireEvent.press(resume);

    await waitFor(() => expect(screen.getByTestId('stack-root')).toBeTruthy());
    expect(router.replace).toHaveBeenCalledWith({
      pathname: '/learn',
      params: {
        nodeId: 'node:lesson-1',
        blockId: 'block:lesson-1:intro',
        resumeCheckpointId: 'checkpoint-lesson',
        resumeCursorId: 'step-2',
      },
    });
  });

  // Medido no simulador em 2026-08-10: a partir de `accessibility-extra-extra-large`
  // o cartão de retomada transbordava a tela — título começando em y=-257 e corpo
  // terminando em y=1066 numa tela de 874 pt — e os dois botões deixavam de ser
  // renderizados. O usuário com texto grande e checkpoint salvo abria o app numa
  // tela sem nenhum controle: não retomava e não ia para a jornada.
  //
  // Layout não é calculado neste ambiente de teste, então este caso não observa o
  // transbordo. O que ele fixa é o mecanismo que torna os botões alcançáveis
  // quando ele acontece: o conteúdo mora num contêiner rolável que cresce, e os
  // dois CTAs moram dentro dele. Removido o contêiner, este caso fica vermelho.
  it('mantém os dois CTAs dentro de um contêiner rolável que cresce', async () => {
    mockInspectLaunch.mockResolvedValue({
      kind: 'offer',
      checkpointId: 'checkpoint-lesson',
      surface: 'lesson',
      cursorId: 'step-2',
      target: {
        kind: 'route',
        pathname: '/learn',
        params: { nodeId: 'node:lesson-1', blockId: 'block:lesson-1:intro' },
      },
    });

    renderWithProviders(<RootLayout />);

    const scroll = await screen.findByTestId(
      'checkpoint-resume-scroll',
      {},
      { timeout: FIRST_RENDER_TIMEOUT_MS },
    );
    expect(StyleSheet.flatten(scroll.props.contentContainerStyle)).toMatchObject({ flexGrow: 1 });
    expect(within(scroll).getByLabelText('Retomar estudo')).toBeTruthy();
    expect(within(scroll).getByLabelText('Ir para a jornada')).toBeTruthy();
  });

  it('explica o fallback sem linguagem técnica e só abre a Home após o CTA', async () => {
    mockInspectLaunch.mockResolvedValue({
      kind: 'fallback',
      checkpointId: 'checkpoint-lesson',
      restoreFailureCount: 1,
      nextAction: 'home',
    });

    renderWithProviders(<RootLayout />);

    expect(await screen.findByText('Vamos continuar pela jornada', {}, { timeout: FIRST_RENDER_TIMEOUT_MS })).toBeTruthy();
    expect(screen.getByText(/Seu progresso confirmado foi preservado/)).toBeTruthy();
    expect(screen.queryByTestId('stack-root')).toBeNull();

    fireEvent.press(screen.getByLabelText('Ir para a jornada'));

    await waitFor(() => expect(screen.getByTestId('stack-root')).toBeTruthy());
    expect(router.replace).not.toHaveBeenCalled();
  });

  it('mostra a apresentação de boas-vindas em vez do Stack quando o beta gate está desativado e o primeiro uso ainda não foi visto', async () => {
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);

    renderWithProviders(<RootLayout />);

    expect(
      await screen.findByTestId('welcome-finish', {}, { timeout: FIRST_RENDER_TIMEOUT_MS }),
    ).toBeTruthy();
    expect(screen.queryByTestId('stack-root')).toBeNull();
  });

  it('ao concluir, persiste a saída, monta o Stack e abre o próximo nó elegível', async () => {
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);
    (router.replace as jest.Mock).mockImplementation(() => {
      expect(screen.getByTestId('stack-root')).toBeTruthy();
    });

    renderWithProviders(<RootLayout />);

    const finishButton = await screen.findByTestId('welcome-finish', {}, { timeout: FIRST_RENDER_TIMEOUT_MS });
    const bootstrapsAntesDaSaida = journeyBootstrapCalls();
    fireEvent.press(finishButton);

    expect(FirstRunService.markSeen).toHaveBeenCalledWith('completed', 1);

    await waitFor(() => {
      expect(screen.getByTestId('stack-root')).toBeTruthy();
    });
    expect(screen.queryByTestId('welcome-finish')).toBeNull();
    expect(journeyBootstrapCalls() - bootstrapsAntesDaSaida).toBe(1);
    expect(router.replace).toHaveBeenCalledWith({
      pathname: '/learn',
      params: {
        nodeId: 'node:lesson-1',
        blockId: 'block:lesson-1:intro',
      },
    });
  });

  it('aguarda markSeen antes de consultar a jornada ou navegar', async () => {
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);
    let releaseMarkSeen: (() => void) | undefined;
    (FirstRunService.markSeen as jest.Mock).mockReturnValue(
      new Promise<void>((resolve) => {
        releaseMarkSeen = resolve;
      }),
    );

    renderWithProviders(<RootLayout />);

    const botaoConcluir = await screen.findByTestId('welcome-finish', {}, { timeout: FIRST_RENDER_TIMEOUT_MS });
    const bootstrapsAntesDaSaida = journeyBootstrapCalls();
    fireEvent.press(botaoConcluir);

    expect(journeyBootstrapCalls()).toBe(bootstrapsAntesDaSaida);
    expect(router.replace).not.toHaveBeenCalled();
    expect(screen.queryByTestId('stack-root')).toBeNull();

    releaseMarkSeen?.();

    await waitFor(() => expect(router.replace).toHaveBeenCalledTimes(1));
  });

  it('Pular persiste a saída e abre a Home sem consultar a jornada', async () => {
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);

    renderWithProviders(<RootLayout />);

    const botaoPular = await screen.findByTestId('welcome-skip', {}, { timeout: FIRST_RENDER_TIMEOUT_MS });
    const bootstrapsAntesDaSaida = journeyBootstrapCalls();
    fireEvent.press(botaoPular);

    await waitFor(() => expect(screen.getByTestId('stack-root')).toBeTruthy());
    expect(FirstRunService.markSeen).toHaveBeenCalledWith('skipped', 1);
    expect(journeyBootstrapCalls()).toBe(bootstrapsAntesDaSaida);
    expect(router.replace).not.toHaveBeenCalled();
  });

  it('recusa toque duplo enquanto a saída está em voo', async () => {
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);
    let releaseMarkSeen: (() => void) | undefined;
    (FirstRunService.markSeen as jest.Mock).mockReturnValue(
      new Promise<void>((resolve) => {
        releaseMarkSeen = resolve;
      }),
    );

    renderWithProviders(<RootLayout />);

    const finishButton = await screen.findByTestId(
      'welcome-finish',
      {},
      { timeout: FIRST_RENDER_TIMEOUT_MS },
    );
    fireEvent.press(finishButton);
    fireEvent.press(finishButton);

    expect(FirstRunService.markSeen).toHaveBeenCalledTimes(1);

    releaseMarkSeen?.();
    await waitFor(() => expect(router.replace).toHaveBeenCalledTimes(1));
  });

  it('cai na Home quando não existe próximo nó navegável', async () => {
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);
    (JourneyProgressService.bootstrap as jest.Mock).mockResolvedValue(snapshotWith(null));

    renderWithProviders(<RootLayout />);

    fireEvent.press(
      await screen.findByTestId('welcome-finish', {}, { timeout: FIRST_RENDER_TIMEOUT_MS }),
    );

    await waitFor(() => expect(screen.getByTestId('stack-root')).toBeTruthy());
    expect(router.replace).not.toHaveBeenCalled();
  });

  it('cai na Home quando a recomendação existe mas ainda está bloqueada', async () => {
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);
    (JourneyProgressService.bootstrap as jest.Mock).mockResolvedValue(
      snapshotWith({ ...LESSON_NODE, status: 'locked' }),
    );

    renderWithProviders(<RootLayout />);

    fireEvent.press(
      await screen.findByTestId('welcome-finish', {}, { timeout: FIRST_RENDER_TIMEOUT_MS }),
    );

    await waitFor(() => expect(screen.getByTestId('stack-root')).toBeTruthy());
    expect(router.replace).not.toHaveBeenCalled();
  });

  it('cai na Home e registra a falha quando a jornada não carrega', async () => {
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);
    (JourneyProgressService.bootstrap as jest.Mock).mockRejectedValue(
      new Error('jornada indisponível'),
    );
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    renderWithProviders(<RootLayout />);

    fireEvent.press(
      await screen.findByTestId('welcome-finish', {}, { timeout: FIRST_RENDER_TIMEOUT_MS }),
    );

    await waitFor(() => expect(screen.getByTestId('stack-root')).toBeTruthy());
    expect(router.replace).not.toHaveBeenCalled();
    expect(TelemetryService.captureError).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({ phase: 'first_run_exit', reason: 'completed' }),
    );

    consoleError.mockRestore();
  });

  it('preserva uma revisão recomendada em instalação que já tinha progresso', async () => {
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);
    (JourneyProgressService.bootstrap as jest.Mock).mockResolvedValue(
      snapshotWith({
        ...LESSON_NODE,
        id: 'node:review:lesson-1',
        type: 'review',
        title: 'Revisar primeira lição',
        blockId: 'block:review:lesson-1',
        status: 'due-review',
      }),
    );

    renderWithProviders(<RootLayout />);

    fireEvent.press(
      await screen.findByTestId('welcome-finish', {}, { timeout: FIRST_RENDER_TIMEOUT_MS }),
    );

    await waitFor(() =>
      expect(router.replace).toHaveBeenCalledWith({
        pathname: '/learn',
        params: {
          nodeId: 'node:review:lesson-1',
          blockId: 'block:review:lesson-1',
        },
      }),
    );
  });

  it('não chama FirstRunService.bootstrap() de novo quando o retry reexecuta o efeito de bootstrap', async () => {
    (AuthService.bootstrap as jest.Mock)
      .mockRejectedValueOnce(new Error('falha de rede'))
      .mockResolvedValue(undefined);

    renderWithProviders(<RootLayout />);

    const retryButton = await screen.findByText('Tentar novamente', {}, { timeout: FIRST_RENDER_TIMEOUT_MS });
    expect(FirstRunService.bootstrap).toHaveBeenCalledTimes(1);

    fireEvent.press(retryButton);

    await waitFor(() => {
      expect(screen.getByTestId('stack-root')).toBeTruthy();
    });

    expect(AuthService.bootstrap).toHaveBeenCalledTimes(2);
    expect(FirstRunService.bootstrap).toHaveBeenCalledTimes(1);
  });

  it('o beta gate tem precedência sobre a apresentação: acesso negado mostra o gate, não a apresentação, mesmo com o primeiro uso pendente', async () => {
    AppConfig.ENABLE_BETA_GATE = true;
    AppConfig.SHOW_DEV_TOOLS = false;
    (BetaService.checkAccess as jest.Mock).mockResolvedValue(false);
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);

    renderWithProviders(<RootLayout />);

    expect(
      await screen.findByTestId('beta-gate', {}, { timeout: FIRST_RENDER_TIMEOUT_MS }),
    ).toBeTruthy();
    expect(screen.queryByTestId('welcome-finish')).toBeNull();
    expect(screen.queryByTestId('stack-root')).toBeNull();

    // O topo do funil não pode existir para quem foi barrado. `first_run_started`
    // viaja junto do primeiro `markStepViewed()` justamente para herdar esta
    // garantia: nenhum passo visto, nenhum `started`.
    expect(FirstRunService.markStepViewed).not.toHaveBeenCalled();
  });

  it('dev tools desarmam o gate mesmo com ENABLE_BETA_GATE ligado — e é essa a combinação de todos os perfis do eas.json', async () => {
    // `shouldEnforceBetaGate = ENABLE_BETA_GATE && !SHOW_DEV_TOOLS`. Os dois
    // lados ja tinham caso proprio; faltava o `&&`. Nao e hipotetico: medido em
    // 2026-08-03, os dois perfis do `eas.json` que ligam o gate ligam TAMBEM o
    // DEV_TOOLS, entao nenhum perfil aplica o gate. Este teste prende esse fato
    // — se um perfil futuro quiser barrar de verdade, ele precisa desligar as
    // dev tools, e e aqui que isso fica dito.
    AppConfig.ENABLE_BETA_GATE = true;
    AppConfig.SHOW_DEV_TOOLS = true;
    (BetaService.checkAccess as jest.Mock).mockResolvedValue(false);
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);

    renderWithProviders(<RootLayout />);

    expect(
      await screen.findByTestId('welcome-finish', {}, { timeout: FIRST_RENDER_TIMEOUT_MS }),
    ).toBeTruthy();
    expect(screen.queryByTestId('beta-gate')).toBeNull();
    expect(BetaService.checkAccess).not.toHaveBeenCalled();
  });

  it('uma vez liberado o acesso ao beta, a apresentação aparece no lugar do gate', async () => {
    AppConfig.ENABLE_BETA_GATE = true;
    AppConfig.SHOW_DEV_TOOLS = false;
    (BetaService.checkAccess as jest.Mock).mockResolvedValue(true);
    (FirstRunService.shouldShowWelcome as jest.Mock).mockReturnValue(true);

    renderWithProviders(<RootLayout />);

    expect(
      await screen.findByTestId('welcome-finish', {}, { timeout: FIRST_RENDER_TIMEOUT_MS }),
    ).toBeTruthy();
    expect(screen.queryByTestId('beta-gate')).toBeNull();
  });

  it('retry chama FirstRunService.bootstrap() de novo depois de uma falha e consegue completar — a promise rejeitada não fica presa no ref', async () => {
    (FirstRunService.bootstrap as jest.Mock)
      .mockRejectedValueOnce(new Error('falha ao ler o estado do primeiro uso'))
      .mockResolvedValue(undefined);

    renderWithProviders(<RootLayout />);

    const retryButton = await screen.findByText('Tentar novamente', {}, { timeout: FIRST_RENDER_TIMEOUT_MS });
    expect(FirstRunService.bootstrap).toHaveBeenCalledTimes(1);

    fireEvent.press(retryButton);

    await waitFor(() => {
      expect(screen.getByTestId('stack-root')).toBeTruthy();
    });

    expect(FirstRunService.bootstrap).toHaveBeenCalledTimes(2);
  });
});
