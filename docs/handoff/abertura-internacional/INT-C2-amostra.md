# INT-C2 — Amostra de m01 e m07

Arquivos relativos a `content-manifest/rtg-2026/aulas/`. Campos em JSON Pointer. Nenhuma frase exigiu reescrita por tamanho.

| Arquivo | Campo | Antes | Depois |
|---|---|---|---|
| en-US/m01.json | /unit/summary | Learn the technologist's role on the team and practice the safety checks before any image: patient ID, hand hygiene, reasons to pause, privacy, and communication. | Learn the imaging professional's role on the team and practice the safety checks before any image: patient ID, hand hygiene, reasons to pause, privacy, and communication. |
| en-US/m01.json | /lessons/0/title | The Technologist's Role | The Imaging Professional's Role |
| en-US/m01.json | /lessons/0/concept/body | In medical imaging, the radiologic technologist performs image acquisition: operating equipment, positioning, checking technical quality, and guiding patients and companions. Ordering an exam, interpreting the image, and issuing the report are clinical decisions. Interpretation belongs to the provider authorized by the facility, and students never interpret or give results. Local teams define exact duties. There is also a third situation: uncertainty. When instructions are unclear or something does not match, describe what you saw and ask for support before continuing. In this path, you practice as a student in supervised simulation. | In medical imaging, the diagnostic imaging professional performs image acquisition: operating equipment, positioning, checking technical quality, and guiding patients and companions. Ordering an exam, interpreting the image, and issuing the report are clinical decisions. Interpretation belongs to the provider authorized by the facility, and students never interpret or give results. Local teams define exact duties. There is also a third situation: uncertainty. When instructions are unclear or something does not match, describe what you saw and ask for support before continuing. In this path, you practice as a student in supervised simulation. |
| en-US/m07.json | /lessons/1/interactions/4/options/0/feedback | Naming the injury is diagnosis, which is outside the student's and technologist's roles. Stick to what the image shows. | Naming the injury is diagnosis, which is outside the student's and imaging professional's roles. Stick to what the image shows. |
| m01.json | /unit/summary | Você conhece o papel do tecnólogo na equipe e pratica as conferências que vêm antes de qualquer imagem: identidade, higiene, sinais de pausa, privacidade e comunicação. | Você conhece o papel do profissional de imagem na equipe e pratica as conferências que vêm antes de qualquer imagem: identidade, higiene, sinais de pausa, privacidade e comunicação. |
| m01.json | /lessons/0/title | O trabalho do tecnólogo | O trabalho do profissional de imagem |
| m01.json | /lessons/0/concept/body | No serviço de imagem, o tecnólogo realiza a aquisição: opera o equipamento, posiciona, confere a qualidade técnica e orienta o paciente e o acompanhante. Indicar o exame, interpretar a imagem e emitir o laudo são decisões clínicas: quem interpreta e lauda é quem a regra do serviço habilita para isso, e o estudante nunca interpreta nem dá resultado. Quem faz o quê, a equipe local define. Existe ainda uma terceira situação, a dúvida. Quando a orientação não está clara ou algo não confere, você descreve o que viu e pede apoio antes de seguir. Nesta trilha, você atua como estudante em simulação supervisionada. | No serviço, o profissional de imagem realiza a aquisição: opera o equipamento, posiciona, confere a qualidade técnica e orienta o paciente e o acompanhante. Indicar o exame, interpretar a imagem e emitir o laudo são decisões clínicas: quem interpreta e lauda é quem a regra do serviço habilita para isso, e o estudante nunca interpreta nem dá resultado. Quem faz o quê, a equipe local define. Existe ainda uma terceira situação, a dúvida. Quando a orientação não está clara ou algo não confere, você descreve o que viu e pede apoio antes de seguir. Nesta trilha, você atua como estudante em simulação supervisionada. |
| m07.json | /lessons/1/interactions/4/options/0/feedback | Nomear a lesão é diagnóstico, e isso não cabe ao estudante nem ao tecnólogo. Retome o que é descrição técnica. | Nomear a lesão é diagnóstico, e isso não cabe ao estudante nem ao profissional de imagem. Retome o que é descrição técnica. |
| ../unidades-en-US.json | /m01/summary | Learn the technologist's role on the team and practice the safety checks before any image: patient ID, hand hygiene, reasons to pause, privacy, and communication. | Learn the imaging professional's role on the team and practice the safety checks before any image: patient ID, hand hygiene, reasons to pause, privacy, and communication. |

## Ajuste de redação

Em m01, “No serviço” evita repetir “imagem” na mesma oração. O resumo em inglês também foi sincronizado no catálogo.

## Comandos

```bash
node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/{,en-US/}m0{1,7}.json
rg -io '\b(tecnólog[oa]s?|técnic[oa]s?|technologists?|technicians?|radiographers?)\b' --no-filename content-manifest/rtg-2026/aulas/{,en-US/}m0{1,7}.json | sort | uniq -c
node --input-type=module <<'JS'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {validateSourceParity} from './scripts/content/rtg-parity.mjs'
for(const m of ['m01','m07']){
 const pair=['','en-US/'].map(lang=>{
  const f='content-manifest/rtg-2026/aulas/'+lang+m+'.json'
  const old=execFileSync('git',['show','976c5fba:'+f],{encoding:'utf8'})
  const now=readFileSync(f,'utf8')
  assert.equal(now,old.replace('No serviço de imagem, o tecnólogo realiza a aquisição','No serviço, o tecnólogo realiza a aquisição').replaceAll('tecnólogo','profissional de imagem').replaceAll('radiologic technologist','diagnostic imaging professional').replaceAll('technologist','imaging professional').replaceAll('Technologist','Imaging Professional'))
  return JSON.parse(now)
 })
 assert.deepEqual(validateSourceParity(...pair),[])
 console.log(m,'OK')
}
JS
```

## Conferência do catálogo

Em 2026-12-21, a única mudança no teste foi a expectativa da linha 145 de `LocalizedCurriculumCatalog.test.ts`, de “The Technologist's Role” para “The Imaging Professional's Role”. No Node 20.20.2, a conferência dos lotes passou e as duas suítes aprovaram os 52 testes.

```sh
node scripts/content/build-rtg-batches.mjs --check
(cd radiant-app && EXPO_NO_DOTENV=1 npx jest --runInBand LocalizedCurriculumCatalog RtgCatalog)
```
