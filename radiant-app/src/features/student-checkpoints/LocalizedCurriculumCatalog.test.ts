import AsyncStorage from '@react-native-async-storage/async-storage';
import { getProductionCurriculumCatalog, ProductionCurriculumCatalog } from './ProductionCurriculumCatalog';
import { LessonCatalogService } from '../content/services/LessonCatalogService';
import { JourneyDefinitionService } from '../journey/services/JourneyDefinitionService';
import { LessonFlowService } from '../lesson-flow/services/LessonFlowService';
import { resetActiveLocale, setActiveLocale } from '../../localization/activeLocale';
import { ItemReviewCoordinator, reviewCatalog } from '../spaced-repetition/services/ItemReviewService';
import { ItemReviewRepository } from '../spaced-repetition/repositories/ItemReviewRepository';
import { AssessmentAttemptRepository } from './AssessmentAttemptRepository';
import { MemoryKeyValueStorage } from './storage';
import { JourneyProgressService } from '../journey/services/JourneyProgressService';
import { itemKey } from '../../types/itemReview';
import { RTG_2026_EN_US_OVERLAYS } from './batches/locales/en-US';
import { RTG_2026_ES_OVERLAYS } from './batches/locales/es';
import m01Es from '../../../../content-manifest/rtg-2026/aulas/es/m01.json';

jest.mock('@react-native-async-storage/async-storage', () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('LocalizedCurriculumCatalog (EUA-A4)', () => {
    beforeEach(async () => {
        resetActiveLocale();
        await AsyncStorage.clear();
    });

    afterEach(() => {
        resetActiveLocale();
    });

    test('preserva 100% dos identificadores, gabaritos, contentVersion e contagem de itens da m01 entre pt-BR e en-US', () => {
        const pt = getProductionCurriculumCatalog('pt-BR');
        const en = getProductionCurriculumCatalog('en-US');

        expect(en.listTracks().map(t => t.id)).toEqual(pt.listTracks().map(t => t.id));
        expect(en.listLessonSummaries().map(s => s.id)).toEqual(pt.listLessonSummaries().map(s => s.id));

        const m01TrackId = 'track:rtg-2026:m01';
        const ptJourney = pt.getJourneyTrackDefinition(m01TrackId)!;
        const enJourney = en.getJourneyTrackDefinition(m01TrackId)!;
        expect(ptJourney).not.toBeNull();
        expect(enJourney).not.toBeNull();

        const ptNodeIds = ptJourney.units.flatMap(u => u.nodes.map(n => n.id));
        const enNodeIds = enJourney.units.flatMap(u => u.nodes.map(n => n.id));
        expect(enNodeIds).toEqual(ptNodeIds);

        const ptLessonIds = pt.listTracks().find(t => t.id === m01TrackId)!.lessonIds;
        const enLessonIds = en.listTracks().find(t => t.id === m01TrackId)!.lessonIds;
        expect(ptLessonIds).toHaveLength(6);
        expect(enLessonIds).toEqual(ptLessonIds);

        let ptInteractionCount = 0;
        let enInteractionCount = 0;
        for (const lessonId of ptLessonIds) {
            const ptAct = pt.getActivityById(lessonId)!;
            const enAct = en.getActivityById(lessonId)!;
            expect(enAct.id).toBe(ptAct.id);
            expect(enAct.provenance.contentVersion).toBe(ptAct.provenance.contentVersion);
            expect(enAct.competencyIds).toEqual(ptAct.competencyIds);
            expect(enAct.steps.map(s => (s.kind === 'presentation' ? s.id : s.interaction.id)))
                .toEqual(ptAct.steps.map(s => (s.kind === 'presentation' ? s.id : s.interaction.id)));

            // Verifica que o título de apresentação mudou para inglês
            const ptOpening = ptAct.steps[0];
            const enOpening = enAct.steps[0];
            if (ptOpening.kind === 'presentation' && enOpening.kind === 'presentation') {
                expect(enOpening.payload.title).not.toBe(ptOpening.payload.title);
            }

            for (let i = 0; i < ptAct.steps.length; i += 1) {
                const ptStep = ptAct.steps[i];
                const enStep = enAct.steps[i];
                if (ptStep.kind === 'interaction' && enStep.kind === 'interaction') {
                    ptInteractionCount += 1;
                    enInteractionCount += 1;
                    expect(enStep.interaction.type).toBe(ptStep.interaction.type);
                    if (ptStep.interaction.type === 'multiple-choice' && enStep.interaction.type === 'multiple-choice') {
                        expect(enStep.interaction.payload.correctOptionId).toBe(ptStep.interaction.payload.correctOptionId);
                        expect(enStep.interaction.payload.options.map(o => o.id))
                            .toEqual(ptStep.interaction.payload.options.map(o => o.id));
                    }
                    if (ptStep.interaction.type === 'categorize' && enStep.interaction.type === 'categorize') {
                        expect(enStep.interaction.payload.categories.map(c => c.id))
                            .toEqual(ptStep.interaction.payload.categories.map(c => c.id));
                        expect(enStep.interaction.payload.items.map(it => ({ id: it.id, categoryId: it.categoryId })))
                            .toEqual(ptStep.interaction.payload.items.map(it => ({ id: it.id, categoryId: it.categoryId })));
                    }
                    if (ptStep.interaction.type === 'ordering' && enStep.interaction.type === 'ordering') {
                        expect(enStep.interaction.payload.correctOrder).toEqual(ptStep.interaction.payload.correctOrder);
                        expect(enStep.interaction.payload.items.map(it => it.id))
                            .toEqual(ptStep.interaction.payload.items.map(it => it.id));
                    }
                    if (ptStep.interaction.type === 'cloze' && enStep.interaction.type === 'cloze') {
                        expect(enStep.interaction.payload.blanks).toEqual(ptStep.interaction.payload.blanks);
                        expect(enStep.interaction.payload.tokens.map(t => t.id))
                            .toEqual(ptStep.interaction.payload.tokens.map(t => t.id));
                    }
                }
            }
        }
        expect(ptInteractionCount).toBe(30);
        expect(enInteractionCount).toBe(30);

        const cpNodes = ptJourney.units[0].nodes.filter(n => n.type === 'checkpoint');
        expect(cpNodes).toHaveLength(6);
        let ptCpItems = 0;
        let enCpItems = 0;
        for (const node of cpNodes) {
            const ptCp = pt.getCheckpointByNodeId(node.id)!;
            const enCp = en.getCheckpointByNodeId(node.id)!;
            ptCpItems += ptCp.items.length;
            enCpItems += enCp.items.length;
            expect(enCp.id).toBe(ptCp.id);
            expect(enCp.items.map(i => ({ id: i.id, correctOptionId: i.correctOptionId })))
                .toEqual(ptCp.items.map(i => ({ id: i.id, correctOptionId: i.correctOptionId })));

            const ptRec = pt.getRecoveryByCheckpointNodeId(node.id)!;
            const enRec = en.getRecoveryByCheckpointNodeId(node.id)!;
            expect(enRec.competencyId).toBe(ptRec.competencyId);
            expect(enRec.guided.id).toBe(ptRec.guided.id);
            expect(enRec.guided.correctOptionId).toBe(ptRec.guided.correctOptionId);
            expect(enRec.transfer.id).toBe(ptRec.transfer.id);
            expect(enRec.transfer.correctOptionId).toBe(ptRec.transfer.correctOptionId);
        }
        expect(ptCpItems).toBe(12);
        expect(enCpItems).toBe(12);
    });

    test('em es, a unidade traduzida vem em espanhol e a que ainda não foi traduzida cai inteira no inglês', () => {
        const pt = getProductionCurriculumCatalog('pt-BR');
        const en = getProductionCurriculumCatalog('en-US');
        const es = getProductionCurriculumCatalog('es');
        const translated = new Set(Object.keys(RTG_2026_ES_OVERLAYS));
        expect(translated.has('batch:rtg-2026:m01')).toBe(true);

        const [ptTracks, enTracks, esTracks] = [pt, en, es].map(catalog => catalog.listTracks());
        expect(esTracks.map(track => track.id)).toEqual(ptTracks.map(track => track.id));
        esTracks.forEach((track, index) => {
            const isTranslated = translated.has(track.id.replace(/^track:/, 'batch:'));
            expect([track.id, track.title === enTracks[index].title]).toEqual([track.id, !isTranslated]);
            expect(track.title).not.toBe(ptTracks[index].title);
        });

        const m01 = 'activity:rtg-2026:m01:aula-01';
        // A primeira unidade sem tradução, seja qual for: a lista cresce a cada lote.
        const untranslated = esTracks.find(track => !translated.has(track.id.replace(/^track:/, 'batch:')))!.lessonIds[0];
        const ids = (id: string) => [pt, en, es].map(catalog => JSON.stringify(catalog.getActivityById(id)!.steps.map(step => step.kind === 'presentation' ? step.id : step.interaction.id)));
        for (const id of [m01, untranslated]) expect(new Set(ids(id)).size).toBe(1);
        const summary = es.listLessonSummaries().find(lesson => lesson.id === m01);
        expect(summary?.title).toBe(m01Es.lessons[0].title);
        expect(es.getActivityById(untranslated)).toEqual(en.getActivityById(untranslated));
    });

    test('em es, o marco de fim de unidade é texto do app: sai em espanhol também na unidade que ainda está em inglês', () => {
        const es = getProductionCurriculumCatalog('es');
        const rewards = es.listTracks().map(track => {
            const { nodes, title } = es.getJourneyTrackDefinition(track.id)!.units[0];
            const { title: rewardTitle, description } = nodes.find(node => node.type === 'reward')!;
            return [track.id, title, rewardTitle, description];
        });
        expect(rewards).toHaveLength(40);
        expect(rewards).toEqual(rewards.map(([id, title]) => [id, title, 'Unidad completada', `Completaste la unidad ${title}.`]));
    });

    test('entrega os 40 nomes de unidades em en-US e cai em pt-BR para aulas sem tradução sem quebrar', () => {
        const ptTracks = getProductionCurriculumCatalog('pt-BR').listTracks();
        const enTracks = getProductionCurriculumCatalog('en-US').listTracks();
        expect(ptTracks).toHaveLength(40);
        expect(enTracks).toHaveLength(40);

        for (let i = 0; i < ptTracks.length; i += 1) {
            expect(enTracks[i].id).toBe(ptTracks[i].id);
            expect(enTracks[i].title).not.toBe(ptTracks[i].title);
            expect(enTracks[i].title).not.toMatch(/\b(?:ARRT|ASRT)\b/);
        }

        // Em runtime, alternar o idioma também atualiza os serviços.
        setActiveLocale('en-US');
        expect(LessonCatalogService.listTracks().find(t => t.id === 'track:rtg-2026:m01')?.title)
            .toBe('Entering the Profession and Patient Care');
        expect(JourneyDefinitionService.getTrackDefinition('track:rtg-2026:m01').units[0].nodes[0].title)
            .toBe("The Imaging Professional's Role");
        expect(JourneyDefinitionService.getTrackDefinition('track:rtg-2026:m01').units[0].nodes[1].title)
            .toBe('Assessment 1 of 6');

        const untranslatedTrack = enTracks.find(track => !Object.hasOwn(
            RTG_2026_EN_US_OVERLAYS, track.id.replace(/^track:/, 'batch:'),
        ));
        if (untranslatedTrack) {
            const lessonId = untranslatedTrack.lessonIds[0];
            const enLesson = LessonFlowService.getActivityById(lessonId);
            setActiveLocale('pt-BR');
            const ptLesson = LessonFlowService.getActivityById(lessonId);
            expect(enLesson?.steps[0]).toBeDefined();
            expect(enLesson?.steps[0]).toEqual(ptLesson?.steps[0]);
        }
    });

    test.each([
        ...[
            'm02', 'm03', 'm04', 'm05', 'm06', 'm07', 'm08', 'm09',
            'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16',
        ].map(unit => [unit, 6] as const),
        ['s-ir', 8], ['s-md', 8], ['s-mn', 8], ['s-od', 7],
        ['s-rm', 8], ['s-rt', 8], ['s-tc', 8], ['s-us', 6],
    ] as const)(
        'carrega as aulas da %s (%i) em en-US com os mesmos IDs de pt-BR', (unit, lessonCount) => {
            const pt = getProductionCurriculumCatalog('pt-BR');
            const en = getProductionCurriculumCatalog('en-US');
            const trackId = `track:rtg-2026:${unit}`;
            const ptLessons = pt.listTracks().find(track => track.id === trackId)!.lessonIds;
            const enLessons = en.listTracks().find(track => track.id === trackId)!.lessonIds;
            expect(ptLessons).toHaveLength(lessonCount);
            expect(enLessons).toEqual(ptLessons);
            for (const lessonId of ptLessons) {
                const ptOpening = pt.getActivityById(lessonId)?.steps[0];
                const enOpening = en.getActivityById(lessonId)?.steps[0];
                expect(ptOpening?.kind).toBe('presentation');
                expect(enOpening?.kind).toBe('presentation');
                if (ptOpening?.kind === 'presentation' && enOpening?.kind === 'presentation') {
                    expect(enOpening.id).toBe(ptOpening.id);
                    expect(enOpening.payload.title).not.toBe(ptOpening.payload.title);
                }
            }
        },
    );

    test('progresso, revisão espaçada e recuperação de erros feitos em um idioma aparecem no outro', async () => {
        const lessonId = 'activity:rtg-2026:m01:aula-01';
        const lessonNodeId = `node:${lessonId}`;
        const checkpointNodeId = 'node:checkpoint:rtg-2026:m01:aula-01';
        const now = new Date('2026-11-29T18:00:00.000Z');

        // 1. Conclui aula 1 em pt-BR
        setActiveLocale('pt-BR');
        await JourneyProgressService.markNodeCompleted(lessonNodeId);

        // 2. Troca para en-US: progresso da aula 1 permanece concluído e desbloqueia a avaliação 1
        setActiveLocale('en-US');
        const snapshotEn = await JourneyProgressService.getSnapshot(
            JourneyDefinitionService.getTrackDefinition('track:rtg-2026:m01'),
        );
        const lessonNodeEn = snapshotEn.track.units[0].nodes.find(n => n.id === lessonNodeId);
        const cpNodeEn = snapshotEn.track.units[0].nodes.find(n => n.id === checkpointNodeId);
        expect(lessonNodeEn?.status).toBe('completed');
        expect(cpNodeEn?.status).toBe('available');
        expect(cpNodeEn?.title).toBe('Assessment 1 of 6');

        // 3. Reprova na avaliação em en-US (semeia cartões de recuperação/caderno de erros)
        const storage = new MemoryKeyValueStorage();
        const reviewRepo = new ItemReviewRepository(storage);
        const attemptRepo = new AssessmentAttemptRepository(storage);
        const coordinator = new ItemReviewCoordinator(reviewRepo, reviewCatalog);

        const cpEn = ProductionCurriculumCatalog.getCheckpointByNodeId(checkpointNodeId)!;
        const batchEn = ProductionCurriculumCatalog.getBatchByCheckpointNodeId(checkpointNodeId)!;
        const evaluation = await attemptRepo.submit({
            operationId: 'op:cross-locale-1',
            checkpointId: 'cp:cross-locale-1',
            flowId: 'flow:cross-locale',
            attemptId: 'attempt:cross-locale-1',
            checkpointDefinitionId: cpEn.id,
            unitId: batchEn.unitId,
            journeyNodeId: checkpointNodeId,
            activityId: batchEn.batchId,
            contentVersion: batchEn.contentVersion,
            curriculumKind: 'v2',
            committedAt: now.toISOString(),
            itemOutcomes: cpEn.items.map(item => ({
                itemId: item.id,
                activityId: lessonId,
                competencyIds: [...item.competencyIds],
                evidenceKind: 'independent-recall' as const,
                outcome: 'incorrect' as const,
                isCriticalError: false,
                hintUsed: false,
                durationBucket: 'unknown' as const,
            })),
        }, batchEn.activities);
        expect(evaluation.attempt.passed).toBe(false);

        // 4. Fila de revisão em en-US tem os itens em inglês (guiado vence na hora, transferência no dia seguinte)
        const dueLater = new Date(now.getTime() + 2 * 86_400_000);
        const queueEn = await coordinator.loadQueue([], dueLater);
        expect(queueEn.length).toBeGreaterThanOrEqual(2);
        const enKeys = queueEn.map(entry => itemKey(entry.card!.item));
        const enPrompts = queueEn.map(entry => entry.question.prompt);

        // 5. Troca de volta para pt-BR: mesmos cartões aparecem com os mesmos itemKeys, agora em português!
        setActiveLocale('pt-BR');
        const queuePt = await coordinator.loadQueue([], dueLater);
        expect(queuePt.map(entry => itemKey(entry.card!.item))).toEqual(enKeys);
        const ptPrompts = queuePt.map(entry => entry.question.prompt);
        expect(ptPrompts).not.toEqual(enPrompts);

        // Estado da avaliação (caderno de reforço) também é lido em pt-BR sem mismatch de contentVersion
        const statePt = await attemptRepo.getState(checkpointNodeId);
        expect(statePt.evaluation?.attempt.contentVersion).toBe(batchEn.contentVersion);
        expect(statePt.blocked).toBe(true);

        // Progresso da aula também segue concluído em pt-BR
        const snapshotPt = await JourneyProgressService.getSnapshot(
            JourneyDefinitionService.getTrackDefinition('track:rtg-2026:m01'),
        );
        expect(snapshotPt.track.units[0].nodes.find(n => n.id === lessonNodeId)?.status).toBe('completed');
    });
});
