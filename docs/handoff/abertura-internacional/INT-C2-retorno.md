# INT-C2 — retorno
- **Estado:** PARCIAL — amostra pronta para revisão.
- **Pode prosseguir?** NÃO — o volume aguarda o aceite do dono via controlador.
- **Branch e PR:** [int/c2-termo-generico-nas-aulas](https://github.com/andersonsmelo/Radiant/pulls?q=is%3Apr+head%3Aint%2Fc2-termo-generico-nas-aulas), em rascunho.
- **Run do Loop:** runs anteriores fechados. O resultado de `run-1797885841751-8276db02` consta na PR após o fechamento.

## Feito
Oito campos nas aulas, quatro por idioma. Em m01, “No serviço” evita repetir “imagem”. Nenhuma reescrita por tamanho.

## Arquivos alterados
Quatro aulas m01 e m07, unidades-en-US.json, dois handoffs e seis gerados em batches/ (entries.ts, locales/en-US/presentations.ts e rtg-2026-m01.ts e rtg-2026-m07.ts nos dois idiomas). O 14º arquivo é `radiant-app/src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts`. Apenas a linha 145 mudou de “The Technologist’s Role” para “The Imaging Professional’s Role”.

## Documentação atualizada
[Amostra com os nove campos das fontes e comandos](INT-C2-amostra.md).

## Verificação (comando e resultado, com números)
Lint com termos nacionais 4/4, paridade 2/2 e comparação integral das quatro aulas com 976c5fba aprovados. Zero usos antigos da profissão. Restam 21 usos de técnica, técnico ou técnicos relativos ao trabalho e dois de Radiographer no nome de uma entidade.
- `node scripts/content/build-rtg-batches.mjs --check` passou.
- Em radiant-app, Node 20.20.2, `EXPO_NO_DOTENV=1 npx jest --runInBand LocalizedCurriculumCatalog RtgCatalog` passou em 52/52 testes (2 suítes).

## Problemas encontrados
O resumo inglês da m01 e os lotes estavam desatualizados. Ambos foram sincronizados. A expectativa antiga do título causou uma falha em 4.707 testes no ciclo anterior. O controlador autorizou a correção em 2026-12-21.

## Desvios do pedido e por quê
Nenhum no escopo revisto.

## Não feito ou não verificado
Sem volume, mudança de versão ou regra nova no verificador.

## Decisões que esperam o dono
Aceitar a amostra ou indicar ajustes.

## O que a próxima task precisa saber
Sincronizar os resumos e regenerar os lotes no mesmo run das aulas. No volume, declarar e registrar cada expectativa textual da I3 alterada, uma linha por vez. Preservar `radiology-technologist` e `castRoleTechnologist`. A regra do verificador continua com INT-A3.
