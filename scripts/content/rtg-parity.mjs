// Verificador de paridade estrutural entre a fonte canônica (pt-BR) e uma tradução (ex.: en-US).
// Garante que nenhum identificador, gabarito, relação posição->resposta, geometria ou contentVersion
// muda na troca de idioma.

function sameJson(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function compareChoiceItem(where, base, translated, errors) {
  if (!sameJson(base.sourceIds, translated.sourceIds)) {
    errors.push(`${where}: sourceIds divergem entre pt-BR e tradução`);
  }
  const baseOptions = Array.isArray(base.options) ? base.options : [];
  const translatedOptions = Array.isArray(translated.options) ? translated.options : [];
  if (baseOptions.length !== translatedOptions.length) {
    errors.push(`${where}: contagem de options diverge (${baseOptions.length} vs ${translatedOptions.length})`);
    return;
  }
  baseOptions.forEach((option, index) => {
    if (Boolean(option.correct) !== Boolean(translatedOptions[index]?.correct)) {
      errors.push(`${where}.options[${index}]: gabarito (correct) diverge na posição ${index}`);
    }
  });
}

function compareInteraction(where, base, translated, errors) {
  if (base.id !== translated.id) errors.push(`${where}: id diverge (${base.id} vs ${translated.id})`);
  if (base.type !== translated.type) {
    errors.push(`${where}: type diverge (${base.type} vs ${translated.type})`);
    return;
  }
  if (base.role !== translated.role) errors.push(`${where}: role diverge (${base.role} vs ${translated.role})`);
  if (Boolean(base.criticalSafety) !== Boolean(translated.criticalSafety)) {
    errors.push(`${where}: criticalSafety diverge`);
  }
  if (!sameJson(base.sourceIds, translated.sourceIds)) {
    errors.push(`${where}: sourceIds divergem`);
  }
  if (base.imageId !== translated.imageId || base.diagramId !== translated.diagramId || base.videoId !== translated.videoId) {
    errors.push(`${where}: referência de mídia (imageId/diagramId/videoId) diverge`);
  }

  switch (base.type) {
    case 'multiple-choice':
    case 'case-decision':
    case 'multi-select':
      compareChoiceItem(where, base, translated, errors);
      break;
    case 'comparison':
      compareChoiceItem(where, base, translated, errors);
      if (Array.isArray(base.options) && Array.isArray(translated.options)) {
        base.options.forEach((option, index) => {
          if (option.imageId !== translated.options[index]?.imageId) {
            errors.push(`${where}.options[${index}]: imageId diverge`);
          }
        });
      }
      break;
    case 'ordering':
      if ((base.items?.length ?? 0) !== (translated.items?.length ?? 0)) {
        errors.push(`${where}: contagem de items em ordering diverge`);
      }
      break;
    case 'matching':
      if ((base.pairs?.length ?? 0) !== (translated.pairs?.length ?? 0)) {
        errors.push(`${where}: contagem de pairs em matching diverge`);
      }
      break;
    case 'cloze':
      if ((base.answers?.length ?? 0) !== (translated.answers?.length ?? 0)) {
        errors.push(`${where}: contagem de answers em cloze diverge`);
      }
      if ((base.distractors?.length ?? 0) !== (translated.distractors?.length ?? 0)) {
        errors.push(`${where}: contagem de distractors em cloze diverge`);
      }
      break;
    case 'true-false':
    case 'blitz': {
      const baseSt = Array.isArray(base.statements) ? base.statements : [];
      const trSt = Array.isArray(translated.statements) ? translated.statements : [];
      if (baseSt.length !== trSt.length) {
        errors.push(`${where}: contagem de statements diverge`);
        break;
      }
      baseSt.forEach((st, index) => {
        if (Boolean(st.correct) !== Boolean(trSt[index]?.correct)) {
          errors.push(`${where}.statements[${index}]: gabarito (correct) diverge`);
        }
      });
      break;
    }
    case 'categorize': {
      const baseCats = Array.isArray(base.categories) ? base.categories : [];
      const trCats = Array.isArray(translated.categories) ? translated.categories : [];
      const baseItems = Array.isArray(base.items) ? base.items : [];
      const trItems = Array.isArray(translated.items) ? translated.items : [];
      if (baseCats.length !== trCats.length) {
        errors.push(`${where}: contagem de categories diverge`);
      }
      if (baseItems.length !== trItems.length) {
        errors.push(`${where}: contagem de items em categorize diverge`);
        break;
      }
      baseItems.forEach((item, index) => {
        const baseCatIndex = baseCats.indexOf(item.category);
        const trCatIndex = trCats.indexOf(trItems[index]?.category);
        if (baseCatIndex !== trCatIndex) {
          errors.push(`${where}.items[${index}]: índice de categoria diverge (${baseCatIndex} vs ${trCatIndex})`);
        }
      });
      break;
    }
    case 'hotspot':
    case 'risk-hunt': {
      const baseRegions = Array.isArray(base.regions) ? base.regions : [];
      const trRegions = Array.isArray(translated.regions) ? translated.regions : [];
      if (baseRegions.length !== trRegions.length) {
        errors.push(`${where}: contagem de regions diverge`);
        break;
      }
      baseRegions.forEach((region, index) => {
        const tr = trRegions[index];
        if (!tr || region.x !== tr.x || region.y !== tr.y || region.width !== tr.width || region.height !== tr.height) {
          errors.push(`${where}.regions[${index}]: geometria diverge`);
        }
        if (region.alvo !== tr?.alvo) {
          errors.push(`${where}.regions[${index}]: alvo canônico diverge (${region.alvo} vs ${tr?.alvo})`);
        }
        if (base.type === 'hotspot' && Boolean(region.correct) !== Boolean(tr?.correct)) {
          errors.push(`${where}.regions[${index}]: correct diverge`);
        }
        if (base.type === 'risk-hunt' && Boolean(region.risk) !== Boolean(tr?.risk)) {
          errors.push(`${where}.regions[${index}]: risk diverge`);
        }
      });
      break;
    }
    case 'label': {
      const basePoints = Array.isArray(base.points) ? base.points : [];
      const trPoints = Array.isArray(translated.points) ? translated.points : [];
      if (basePoints.length !== trPoints.length) {
        errors.push(`${where}: contagem de points diverge`);
      } else {
        basePoints.forEach((point, index) => {
          const tr = trPoints[index];
          if (!tr || point.x !== tr.x || point.y !== tr.y || point.alvo !== tr.alvo) {
            errors.push(`${where}.points[${index}]: geometria ou alvo canônico diverge`);
          }
        });
      }
      if ((base.distractors?.length ?? 0) !== (translated.distractors?.length ?? 0)) {
        errors.push(`${where}: contagem de distractors em label diverge`);
      }
      break;
    }
    case 'conversation': {
      if (base.speaker !== translated.speaker) errors.push(`${where}: speaker diverge`);
      const baseTurns = Array.isArray(base.turns) ? base.turns : [];
      const trTurns = Array.isArray(translated.turns) ? translated.turns : [];
      if (baseTurns.length !== trTurns.length) {
        errors.push(`${where}: contagem de turns diverge`);
        break;
      }
      baseTurns.forEach((turn, tIndex) => {
        const trTurn = trTurns[tIndex];
        if ((turn.options?.length ?? 0) !== (trTurn?.options?.length ?? 0)) {
          errors.push(`${where}.turns[${tIndex}]: contagem de options diverge`);
          return;
        }
        turn.options.forEach((option, oIndex) => {
          if (Boolean(option.correct) !== Boolean(trTurn.options[oIndex]?.correct)) {
            errors.push(`${where}.turns[${tIndex}].options[${oIndex}]: correct diverge`);
          }
        });
      });
      break;
    }
    case 'bench': {
      if (base.simulator !== translated.simulator || base.mode !== translated.mode || !sameJson(base.goal, translated.goal)) {
        errors.push(`${where}: parâmetros de bench (simulator/mode/goal) divergem`);
      }
      const stripControl = (c) => ({ id: c.id, min: c.min, max: c.max, step: c.step, initial: c.initial });
      if (!sameJson((base.controls ?? []).map(stripControl), (translated.controls ?? []).map(stripControl))) {
        errors.push(`${where}: controles numéricos de bench divergem`);
      }
      break;
    }
    case 'explainer':
      compareChoiceItem(where, base, translated, errors);
      if ((base.steps?.length ?? 0) !== (translated.steps?.length ?? 0)) {
        errors.push(`${where}: contagem de steps em explainer diverge`);
      }
      break;
    case 'parameter-lab':
      if (base.model !== translated.model || base.start !== translated.start || !sameJson(base.goal, translated.goal)) {
        errors.push(`${where}: parâmetros de parameter-lab divergem`);
      }
      break;
  }
}

export function validateSourceParity(baseDoc, translatedDoc) {
  const errors = [];
  if (baseDoc?.schemaVersion !== translatedDoc?.schemaVersion) {
    errors.push(`schemaVersion diverge (${baseDoc?.schemaVersion} vs ${translatedDoc?.schemaVersion})`);
  }
  if (baseDoc?.unit?.id !== translatedDoc?.unit?.id || baseDoc?.unit?.code !== translatedDoc?.unit?.code) {
    errors.push(`unit.id/code diverge (${baseDoc?.unit?.id}/${baseDoc?.unit?.code} vs ${translatedDoc?.unit?.id}/${translatedDoc?.unit?.code})`);
  }
  const stripSource = (s) => ({ id: s.id, url: s.url, accessedAt: s.accessedAt, use: s.use });
  if (!sameJson((baseDoc?.sources ?? []).map(stripSource), (translatedDoc?.sources ?? []).map(stripSource))) {
    errors.push('sources (id/url/accessedAt/use) divergem');
  }
  const baseLessons = Array.isArray(baseDoc?.lessons) ? baseDoc.lessons : [];
  const trLessons = Array.isArray(translatedDoc?.lessons) ? translatedDoc.lessons : [];
  if (baseLessons.length !== trLessons.length) {
    errors.push(`contagem de lessons diverge (${baseLessons.length} vs ${trLessons.length})`);
    return errors;
  }
  baseLessons.forEach((baseLesson, li) => {
    const trLesson = trLessons[li];
    const where = `lessons[${li}](${baseLesson.id})`;
    if (baseLesson.id !== trLesson?.id || baseLesson.code !== trLesson?.code) {
      errors.push(`${where}: id/code diverge`);
    }
    if (baseLesson.minutes !== trLesson?.minutes) {
      errors.push(`${where}: minutes diverge`);
    }
    if (baseLesson.concept?.visual !== trLesson?.concept?.visual) {
      errors.push(`${where}: concept.visual diverge`);
    }
    if (baseLesson.concept?.video !== trLesson?.concept?.video) {
      errors.push(`${where}: concept.video diverge`);
    }
    if ((baseLesson.concept?.keyPoints?.length ?? 0) !== (trLesson?.concept?.keyPoints?.length ?? 0)) {
      errors.push(`${where}: contagem de concept.keyPoints diverge`);
    }
    const baseSpeakers = (baseLesson.scene?.lines ?? []).map(l => l.speaker);
    const trSpeakers = (trLesson?.scene?.lines ?? []).map(l => l.speaker);
    if (!sameJson(baseSpeakers, trSpeakers)) {
      errors.push(`${where}: speakers de scene.lines divergem`);
    }
    if (baseLesson.closing?.line?.speaker !== trLesson?.closing?.line?.speaker) {
      errors.push(`${where}: speaker de closing.line diverge`);
    }
    const baseInteractions = Array.isArray(baseLesson.interactions) ? baseLesson.interactions : [];
    const trInteractions = Array.isArray(trLesson?.interactions) ? trLesson.interactions : [];
    if (baseInteractions.length !== trInteractions.length) {
      errors.push(`${where}: contagem de interactions diverge`);
    } else {
      baseInteractions.forEach((interaction, ii) => {
        compareInteraction(`${where}.interactions[${ii}](${interaction.id})`, interaction, trInteractions[ii], errors);
      });
    }
    const baseCp = Array.isArray(baseLesson.checkpoint) ? baseLesson.checkpoint : [];
    const trCp = Array.isArray(trLesson?.checkpoint) ? trLesson.checkpoint : [];
    if (baseCp.length !== trCp.length) {
      errors.push(`${where}: contagem de checkpoint diverge`);
    } else {
      baseCp.forEach((item, ci) => compareChoiceItem(`${where}.checkpoint[${ci}]`, item, trCp[ci], errors));
    }
    if (baseLesson.recovery?.guided?.item && trLesson?.recovery?.guided?.item) {
      compareChoiceItem(`${where}.recovery.guided.item`, baseLesson.recovery.guided.item, trLesson.recovery.guided.item, errors);
    } else {
      errors.push(`${where}.recovery.guided.item: ausente`);
    }
    if (baseLesson.recovery?.transfer?.item && trLesson?.recovery?.transfer?.item) {
      compareChoiceItem(`${where}.recovery.transfer.item`, baseLesson.recovery.transfer.item, trLesson.recovery.transfer.item, errors);
    } else {
      errors.push(`${where}.recovery.transfer.item: ausente`);
    }
  });
  return errors;
}

/**
 * Extrai a assinatura estrutural imutável de um lote promovido:
 * IDs, gabaritos, ordem embaralhada de IDs, coordenadas, mídia e contentVersion.
 * Traduções equivalentes DEVEM produzir exatamente a mesma assinatura.
 */
export function structuralSignature(batch) {
  return {
    batchId: batch.batchId,
    trackId: batch.trackId,
    unitId: batch.unitId,
    contentVersion: batch.contentVersion,
    competencyIds: batch.competencyIds,
    activities: batch.activities.map(activity => ({
      id: activity.id,
      competencyIds: activity.competencyIds,
      contentVersion: activity.provenance.contentVersion,
      sourceIds: activity.provenance.sourceIds,
      steps: activity.steps.map(step => {
        if (step.kind === 'presentation') {
          return {
            kind: 'presentation',
            id: step.id,
            role: step.role,
            visual: step.payload.visual ?? null,
            video: step.payload.video ?? null,
            speakers: step.payload.dialogue?.lines.map(l => l.speaker) ?? null,
          };
        }
        const i = step.interaction;
        const base = {
          kind: 'interaction',
          id: i.id,
          type: i.type,
          competencyIds: i.competencyIds,
          evidenceKind: i.evidenceKind,
          criticalSafety: i.criticalSafety,
        };
        const p = i.payload;
        switch (i.type) {
          case 'multiple-choice':
          case 'case-decision':
            return { ...base, optionIds: p.options.map(o => o.id), correctOptionId: p.correctOptionId };
          case 'comparison':
            return { ...base, options: p.options.map(o => ({ id: o.id, imageRef: o.imageRef })), correctOptionId: p.correctOptionId };
          case 'ordering':
            return { ...base, itemIds: p.items.map(x => x.id), correctOrder: p.correctOrder };
          case 'matching':
            return { ...base, pairIds: p.pairs.map(x => x.id) };
          case 'cloze':
            return { ...base, segmentCount: p.segments.length, tokenIds: p.tokens.map(t => t.id), blanks: p.blanks };
          case 'true-false':
          case 'blitz':
            return { ...base, statements: p.statements.map(s => ({ id: s.id, isTrue: s.isTrue })), passCount: p.passCount ?? null };
          case 'categorize':
            return { ...base, categoryIds: p.categories.map(c => c.id), items: p.items.map(x => ({ id: x.id, categoryId: x.categoryId })) };
          case 'multi-select':
            return { ...base, optionIds: p.options.map(o => o.id), correctOptionIds: p.correctOptionIds };
          case 'hotspot':
            return { ...base, imageRef: p.imageRef, regions: p.regions.map(r => ({ id: r.id, x: r.x, y: r.y, width: r.width, height: r.height })), correctRegionIds: p.correctRegionIds };
          case 'risk-hunt':
            return { ...base, imageRef: p.imageRef, regions: p.regions.map(r => ({ id: r.id, x: r.x, y: r.y, width: r.width, height: r.height })), riskRegionIds: p.riskRegionIds };
          case 'label':
            return { ...base, imageRef: p.imageRef, points: p.points.map(pt => ({ id: pt.id, x: pt.x, y: pt.y, correctLabelId: pt.correctLabelId })), labelIds: p.labels.map(l => l.id) };
          case 'conversation':
            return { ...base, speaker: p.speaker, turns: p.turns.map(t => ({ id: t.id, optionIds: t.options.map(o => o.id), correctOptionId: t.correctOptionId })) };
          case 'bench':
            return { ...base, simulator: p.simulator, mode: p.mode, goal: p.goal, controls: p.controls.map(c => ({ id: c.id, min: c.min, max: c.max, step: c.step, initial: c.initial })) };
          case 'explainer':
            return { ...base, videoId: p.videoId, stepIds: p.steps.map(s => s.id), optionIds: p.options.map(o => o.id), correctOptionId: p.correctOptionId };
          case 'parameter-lab':
            return { ...base, model: p.model, start: p.start, goal: p.goal };
          default:
            return base;
        }
      }),
    })),
    checkpoint: {
      id: batch.checkpoint.id,
      targetScoreBasisPoints: batch.checkpoint.targetScoreBasisPoints,
      items: batch.checkpoint.items.map(item => ({
        id: item.id,
        competencyIds: item.competencyIds,
        optionIds: item.options.map(o => o.id),
        correctOptionId: item.correctOptionId,
      })),
    },
    recovery: (batch.wide?.recovery ?? []).map(rec => ({
      competencyId: rec.competencyId,
      guided: { id: rec.guided.id, optionIds: rec.guided.options.map(o => o.id), correctOptionId: rec.guided.correctOptionId },
      transfer: { id: rec.transfer.id, optionIds: rec.transfer.options.map(o => o.id), correctOptionId: rec.transfer.correctOptionId },
    })),
  };
}

export function validateBatchParity(baseBatch, translatedBatch) {
  const baseSig = structuralSignature(baseBatch);
  const trSig = structuralSignature(translatedBatch);
  if (sameJson(baseSig, trSig)) return [];
  const errors = [];
  if (baseSig.batchId !== trSig.batchId) errors.push(`batchId diverge: ${baseSig.batchId} vs ${trSig.batchId}`);
  if (baseSig.contentVersion !== trSig.contentVersion) errors.push(`contentVersion diverge: ${baseSig.contentVersion} vs ${trSig.contentVersion}`);
  if (!sameJson(baseSig.competencyIds, trSig.competencyIds)) errors.push('competencyIds divergem');
  if (!sameJson(baseSig.activities, trSig.activities)) errors.push('assinatura estrutural de activities diverge');
  if (!sameJson(baseSig.checkpoint, trSig.checkpoint)) errors.push('assinatura estrutural de checkpoint diverge');
  if (!sameJson(baseSig.recovery, trSig.recovery)) errors.push('assinatura estrutural de recovery diverge');
  if (!errors.length) errors.push('assinatura estrutural do lote diverge');
  return errors;
}
