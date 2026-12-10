# EUA-A1 — retorno

- **Estado** — CONCLUÍDA
- **Pode prosseguir?** — COM RESSALVAS. A EUA-A2 depende da aprovação da proposta na porta P1.
- **Branch e PR** — `eua/a1-inventario-localizacao`, [PR #101](https://github.com/andersonsmelo/Radiant/pull/101), baseada em `claude/lancamento-eua` (PR #100).
- **Run do Loop** — `run-1795951472854-ee8e56b5`, fechado após validação aprovada e `step finish`. Sessão de leitura `brain-session-1795951440032-5dd2e534` fechada.

## Feito

- Inventário reproduzível de copy, serviços, notificações, Swift, configuração, acessibilidade, formatos, figuras, testes, contratos e pipeline RTG.
- Exportação Hermes local de iOS e Android. Estimativa de inclusão dos textos das 40 unidades em segundo idioma e comparação com a duplicação de lotes.
- Proposta de arquitetura com idioma do aparelho, fallback pt-BR, identidades compartilhadas e estimativas da EUA-A2, EUA-A3 e EUA-A4.

## Arquivos alterados

- `docs/evidence/2026-11-29-lancamento-eua/a1-inventario.md`
- `docs/adr/ADR-2026-11-29-localizacao-radiant.md`
- `docs/handoff/lancamento-eua/EUA-A1-retorno.md`

## Documentação atualizada

Inventário, ADR com status **proposta** e este retorno, disponíveis nos [arquivos da PR #101](https://github.com/andersonsmelo/Radiant/pull/101/files).

## Verificação (comando e resultado, com números)

- `node scripts/content/build-rtg-batches.mjs --check` confirmou 40 lotes. O apêndice do inventário mede 253 aulas e 1.265 interações e registra o comando para cada total.
- A exportação local `expo export` da seção A4 mediu **18.179.855 bytes** de Hermes no iOS e **18.176.050 bytes** no Android. O apêndice A5 reproduz as faixas estimadas.
- A leitura YAML do apêndice A1 contou **3.023** seletores textuais no Maestro, incluindo artefatos gerados e diálogos do sistema.
- `loop validate --run run-1795951472854-ee8e56b5` retornou `VALIDATION_PASSED`, com **15/15** validadores aprovados. `git diff --name-only origin/claude/lancamento-eua...HEAD` lista os **3** arquivos em `docs/`.

## Problemas encontrados

- Os 351 seletores citados no plano são o subconjunto `scrollUntilVisible.element.text`. O inventário inclui também toques, asserções e condições.
- A troca de idioma exige paridade de ordem, ligação de gabarito e identidade de alvos. O gerador deriva IDs de algumas posições, e recuperação e retomada comparam `contentVersion`.
- OCR não reconheceu todos os marcadores curtos ou rotacionados. A inspeção visual dos JPEGs encontrou inscrições em oito imagens, incluindo “Imagem 1/2” na figura de supressão de gordura em m29.

## Desvios do pedido e por quê

A PR #101 usa a branch do plano como base temporária porque a PR #100 seguia aberta. A triagem de texto e o modelo de tamanho têm critérios e limites reproduzíveis no inventário.

## Não feito ou não verificado

A contagem de copy é uma triagem estática com regras e limites declarados. Tamanho em inglês é estimativa. Seleção de idioma no runtime, VoiceOver, Maestro, preço em sandbox, entrega de notificações e widgets no aparelho ainda dependem das próximas tasks.

## Decisões que esperam o dono

Aprovar ou ajustar a proposta na P1 e decidir o merge da PR #101. D1, D2, D3 e D7 seguem o plano e a entrega da faixa B.

## O que a próxima task precisa saber

A EUA-A2 tem como ponto de partida os fluxos de primeiro uso e assinatura. O preço principal permanece o `displayPrice` do StoreKit. O nome efetivo do canal Android e o texto mostrado no prompt iOS precisam de prova no piloto. Preservar IDs, gabaritos e `contentVersion` na passagem para a EUA-A4.
