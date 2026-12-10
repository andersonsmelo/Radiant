# EUA-A2 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — a EUA-A3 pode partir da branch validada. O merge e a aprovação da copy pt-BR ficam com o dono.
- **Branch e PR:** `eua/a2-camada-de-idiomas`, [PR #103 (rascunho)](https://github.com/andersonsmelo/Radiant/pull/103). Base `origin/eua/a1-inventario-localizacao` em `dae834ee` com `origin/claude/lancamento-eua` em `e6bfbda9` incorporada no merge local `dc5bf7da`.
- **Run do Loop:** `run-1795953461673-0a525a4c`, encerrado em `closed`. Sessão do cérebro `brain-session-1795953410962-7fde0cce` encerrada.

## Feito

- Idioma do sistema resolvido antes da primeira rota. Catálogos TypeScript com chaves e argumentos verificados. Primeiro uso e assinatura em pt-BR e en-US, incluindo acessibilidade.
- Tela de planos com vidas ilimitadas e as três decorações. O preço total permanece o `displayPrice`, com destaque acima do equivalente mensal. Renovação automática e cancelamento aparecem junto ao botão de compra.
- Declaração de idiomas e recursos nativos gerados para iOS e Android. Canal Android criado e vinculado ao agendamento pelo ID `study-reminders`.

## Arquivos alterados

- ADR em `docs/adr/`, evidência em `docs/evidence/2026-11-29-lancamento-eua/a2/` e este retorno.
- `radiant-app/app.json`, manifesto e lock de dependências, bootstrap em `src/app/_layout.tsx`, catálogos e guardas em `src/localization/`.
- Primeiro uso, assinatura, comparação de planos e canal de notificações em `radiant-app/src/features/`. [Lista na PR #103](https://github.com/andersonsmelo/Radiant/pull/103/files).

## Documentação atualizada

A ADR de localização está **aceita** por Anderson, com data de 2026-11-29. [Evidência e comandos](https://github.com/andersonsmelo/Radiant/blob/eua/a2-camada-de-idiomas/docs/evidence/2026-11-29-lancamento-eua/a2/README.md).

## Verificação (comando e resultado, com números)

- `loop validate --run run-1795953461673-0a525a4c` — **15 de 15 validadores aprovados**, incluindo a suíte completa do app em `app-quality` e `app-test`.
- `npm test -- --runInBand` com os caminhos de localização, primeiro uso, assinatura, comparação e notificações — **26 suítes, 365 testes aprovados**. A repetição focada com Configurações, localização e notificações aprovou **4 suítes, 56 testes**.
- `node --test scripts/copy-style-contract.test.mjs scripts/maestro-contract.test.mjs scripts/check-native-version.test.mjs` — **81 aprovados**.
- `expo prebuild --no-install` — gerou `pt-BR` e `en-US` nos dois nativos, os dois arquivos de localização iOS e os nomes do canal Android. O teste Android confirma o ID no agendamento.
- iPhone 17 Pro / iOS 26.5 em en-US — primeiro uso e assinatura confirmados pelo Maestro. **Três capturas** na evidência. Os preços em USD são de um fixture local do `StoreKitPort`.

## Problemas encontrados

- O SDK iOS do Xcode rejeitou o deployment target de alguns Pods. A compilação passou com `IPHONEOS_DEPLOYMENT_TARGET=17.0` apenas no comando local. No primeiro teste de assinatura, o Hermes iOS não ofereceu `Intl.PluralRules`. A seleção de singular e plural foi corrigida e revalidada no simulador.
- No primeiro `loop validate`, `app-quality` atingiu o prazo. O `app-test` expôs uma importação nativa no cartão de assinatura que fazia a suíte de Configurações falhar. A leitura nativa passou para a raiz e para o agendamento de notificações.
- No teste pt-BR com preço em USD, o equivalente agora aparece como “US$ 1,92 por mês”, com a moeda do produto e a região de apresentação do app. O valor total segue exatamente o retornado pela loja.
- Fora dos planos, a mudança de texto em pt-BR identificada no diff é o nome do canal Android “Lembretes de estudo”. O prebuild confirma a descrição localizada de notificação no iOS. A caixa de permissão é controlada pelo sistema.

## Desvios do pedido e por quê

A base da PR está empilhada na EUA-A1 enquanto as PRs #100 e #101 aguardam merge. O checkout principal foi devolvido à branch `claude/lancamento-eua`.

## Não feito ou não verificado

O glossário da faixa B, o nome definitivo em inglês, os preços comerciais, a transação real, a entrega de notificações e a validação em aparelho físico continuam pendentes.

## Decisões que esperam o dono

- Aprovar a copy pt-BR acrescentada na tela de planos — “O que a assinatura inclui”, “Vidas ilimitadas”, “3 decorações exclusivas para o perfil”, “Moldura Ouro”, “Selo Cometa” e “Cartão Dourado”. O catálogo inclui o singular “1 decoração exclusiva para o perfil”. O aviso existente de renovação e a instrução de cancelamento passaram para junto do botão. O estado de loja indisponível também passou a mostrar os benefícios.
- Escolher o nome comercial dos EUA na P2 e decidir o merge da PR #103.

## O que a próxima task precisa saber

- Inglês americano provisório. Termos usados para a EUA-B2 revisar — *radiologic technologist*, *exam room*, *review*, *assessment*, *unlimited lives*, *refill*, *Gold Frame*, *Comet Badge*, *Gold Card* e *study reminders*. As expressões de cobrança usam *Apple Account*, *subscription* e *renews automatically*.
- O catálogo de aulas ainda está em pt-BR. A EUA-A3 pode usar a mesma camada de interface e deixar estáveis os IDs dos fluxos. A EUA-A4 usa a ADR aceita para o catálogo de aulas e a identidade de progresso.
