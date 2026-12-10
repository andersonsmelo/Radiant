# EUA-B10 — retorno
- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — os roteiros estão prontos para executar, mas 10 dos 13 passos do App Store Connect continuam bloqueados (mais 1 parcialmente; 2 prontos) por decisões do dono e de terceiros (D2, D4, D6, D9, D10, D11, URLs, capturas), como manda o pedido.
- **Branch e PR:** `eua/b10-roteiro-dos-consoles`, saída de `origin/eua/b9c-correcoes-faixa-b` com `origin/eua/b4b-pacotes-de-revisao` mesclada (merge sem conflito, `a6696e0d`). PR contra `eua/b9c-correcoes-faixa-b`, aberta depois do fechamento do run: o número está na resposta ao dono e na própria PR (escrevê-lo aqui exigiria editar o arquivo fora de um run).
- **Run do Loop:** `run-1796400904255-9b942c0b`, fechado na ordem `validate → step finish → memory write → run close` (o código de cada resposta está na resposta ao dono). Sessão do cérebro `brain-session-1796400891354-290ee146`, só leitura, fechada ao fim.

## Feito

1. **Ficha conferida contra o código** (`docs/store/textos-loja-en-US.md`, nova seção 7): 23 afirmações sobre o que o app faz, tem ou cobra, cada uma com `arquivo:linha`. 20 sustentadas, 1 sustentada com ressalva do lado do app, 2 não sustentadas e corrigidas no texto, 1 bloqueada por URL que não existe. Nenhuma precisou sair da ficha.
2. **Números:** 40 unidades e 253 aulas medidas em `content-manifest/rtg-2026/aulas/en-US/`, iguais às do português; 40 lotes gerados em `locales/en-US/`. Os números da ficha já estavam certos e ficaram; o cabeçalho agora diz de onde e quando vieram.
3. **"Exam room":** pendência no topo da ficha, com as duas alternativas (manter, ou trocar por `imaging room`), as cinco ocorrências, os limites com a troca e o aviso de que a alternativa B pede a mesma troca no app. Não decidido.
4. **Roteiro do App Store Connect** (`docs/store/eua/roteiro-app-store-connect.md`): 13 passos na ordem em que as telas pedem (0 a 12), cada um com onde clicar, o que colar e de qual arquivo, o que conferir depois, se é reversível, e o estado. Inclui a ordem do rascunho de envio (assinaturas e grupo primeiro, versão por último, nunca "Criar novo envio") e a leitura por GET dos itens da submissão.
5. **Roteiro do Play Console** (`docs/store/eua/roteiro-play-console.md`), marcado como **segunda onda** (D7): ficha en-US, gráficos, conteúdo do app, IARC, segurança dos dados, país, preço e versão, sinais de idade.
6. **Tabela de pendências** (seção 1 do roteiro da Apple, mais as do Android no roteiro do Play): D2, D4, D6, D9, D10, D11, URLs em inglês publicadas, exam room, capturas e W-8BEN, cada uma com quem resolve e os passos que trava.
7. **`docs/store/DATA_SAFETY_E_CLASSIFICACAO.md`, nova seção 6 (EUA):** o que muda em privacidade e em classificação para o público americano, cada resposta com a linha da matriz, e cinco perguntas para o advogado.
8. **Capturas en-US:** lista na seção 4 do roteiro da Apple (seis telas em 1242×2688, as de 1290×2796 só se a ficha tiver esse conjunto, captura de revisão da assinatura em 1206×2622 com preço em dólar) e no passo 2 do roteiro do Play (seis em 1080×1920 e a arte de destaque). Nenhuma gerada.

## Arquivos alterados

- `docs/store/textos-loja-en-US.md` (cabeçalho, pendência do exam room, duas linhas das notas ao revisor, nota na seção 5, nova seção 7)
- `docs/store/eua/roteiro-app-store-connect.md` (novo)
- `docs/store/eua/roteiro-play-console.md` (novo)
- `docs/store/DATA_SAFETY_E_CLASSIFICACAO.md` (nova seção 6)
- `docs/handoff/lancamento-eua/EUA-B10-retorno.md` (este)

Mais o merge de `origin/eua/b4b-pacotes-de-revisao`, que trouxe 13 arquivos da EUA-B4 e B4b, todos em `docs/`.

## Documentação atualizada

A ficha, o documento de dados e classificação e os dois roteiros novos. `docs/store/eua/` não tem README de entrada nem está em `FOLDER_MAPS` do `scripts/qa/docs-contract.mjs` (só `docs/trilha` está), então não havia mapa a atualizar. `docs/STATUS.md` e `docs/FILA.md` intocados, como pedido.

## Verificação (comando e resultado, com números)

- **Contagem:** `python3 -c "import json,glob;f=sorted(glob.glob('content-manifest/rtg-2026/aulas/en-US/*.json'));print(len(f),sum(len(json.load(open(x))['lessons']) for x in f))"` → `40 253`.
- **Script de limites e termos da ficha** (seção 6 da ficha, rodado depois das edições): 16 limites `OK`, sobreposição de palavras-chave `[]`, termos proibidos `[]`, vazamento de recurso iOS no Play `[]`, `ALL STORE COPY CHECKS PASSED`.
- **docs-contract:** `node scripts/qa/docs-contract.mjs` → `PASS documentation contract`.
- **`loop validate`:** 1ª tentativa `VALIDATION_FAILED`: 14 de 15 passaram e o `app-quality` estourou o prazo de 300 s, com a carga de 1 minuto em ~7 (o Google Drive ocupava ~110% de CPU; o processo não é do agente e não foi encerrado). O diff é só documentação. 2ª tentativa, esperando a carga cair abaixo de 5 (4,41) e sob `caffeinate -i`: `VALIDATION_PASSED`, **15 de 15** (`app-quality` 270 s, `app-test` 255 s, `content-production` 11 s, os demais abaixo de 6 s). Nenhum simulador ligado nas duas.

## Problemas encontrados

1. **As URLs em inglês não existem no app.** `radiant-app/src/config/legal.ts:12` copia os destinos pt-BR para o en-US: a política e o suporte abrem em português e os Termos abrem o EULA padrão da Apple. Os Termos próprios en-US estão só em rascunho. Isso trava os passos 2, 4, 9 e 10 da Apple e precisa da faixa A depois da publicação.
2. **Duas instruções das notas ao revisor estavam erradas**, e foram corrigidas: o Perfil não tem cartão de assinatura (ele está em Ajustes, `SettingsScreen.tsx:139`, aberto pelo botão do Perfil), e Ajustes não tem item "Legal" (são três links: *Privacy*, *Terms of Use*, *Support Center*).
3. **Nome divergente dentro do app:** a tela de planos chama a decoração de `Gold Card` (`subscriptionCopy.ts:108`) e a tela de decorações a chama de `Golden` (`profileCopy.ts:221`). A ficha segue a tela de planos e o glossário. É da faixa A.
4. **Título da m09 em inglês:** *Exam Prep, Contrast, and Patient Support*. Ali "exam prep" é o preparo do paciente, mas é a expressão que a D1 tira da loja. A ficha não a usa; é da faixa A e do tecnólogo.
5. **A arte de destaque do Play tem "Radiant" desenhado** (`scripts/assets/build-feature-graphic.py:72`), então a versão en-US depende da D2.
6. **Abrir os EUA antes da versão en-US publicaria lá a versão atual,** em português e com o nome que a D2 tirou dos EUA, porque a mudança de disponibilidade vale na hora. Por isso a disponibilidade é o último passo do roteiro, depois da aprovação e com a liberação manual.
7. **O Play aceita uma URL de política e um e-mail de contato por app,** não por idioma. Trocar qualquer um deles para o inglês muda também o Brasil. Ficou como pendência no roteiro do Play e como pergunta ao advogado.
8. O `loop brain session start` devolveu `INTERNAL_ERROR` com `data: {}` duas vezes. A causa era a flag: o comando aceita `--task`, e uma opção desconhecida também cai no `catch` genérico (`cli.js:202`). Não era permissão do macOS; `ls ~/Documents` respondia normalmente.

## Desvios do pedido e por quê

- **Worktree:** o pedido indicava `~/Developer/Radiant-eua-b`, que não existe. A worktree da faixa B registrada no git é `.claude/worktrees/eua-b`, na branch `eua/b9c-correcoes-faixa-b`; o trabalho foi feito nela.
- **Números da ficha não foram "corrigidos"**: a medição em `en-US/` confirmou 40 e 253. O pedido previa correção; não havia o que corrigir.
- **Nada saiu da ficha:** as duas afirmações não sustentadas eram instruções de caminho nas notas ao revisor, e o código sustenta o recurso; corrigir o caminho foi mais fiel do que tirar a instrução.
- **A tabela de pendências mora no roteiro da Apple** (seção 1), e o roteiro do Play aponta para ela, para não haver duas tabelas da mesma coisa.

## Não feito ou não verificado

- Nenhuma ação em App Store Connect, Play Console ou conta; nenhum e-mail; nenhuma captura gerada.
- A ordem das telas e os rótulos vêm das páginas de ajuda da Apple e do Google lidas em 2026-12-04. Parte veio truncada e foi resumida, e nenhuma página trazia data de atualização. A tela real não foi aberta.
- A página de ajuda do formulário **Segurança dos dados** do Play não foi verificada: a URL consultada levou a outra página.
- A conferência da ficha é por leitura de código, não por execução: o app em inglês não foi visto rodando nesta task (EUA-A9).
- O `loop validate` mede o repositório; ele não confere os roteiros contra o console.

## Decisões que esperam o dono

- **D2** nome nos EUA; **D9** e-mail público; **D6** preço, depois do contador; **D10** versão; **D11** API de faixa etária, com o advogado; **D4** parecer, que libera a publicação das URLs.
- **Exam room:** manter ou trocar por `imaging room`, com o tecnólogo (D5).
- **Classificação etária da Apple:** a resposta de competições, por causa da liga.
- **Play:** forma da URL única de privacidade e do contato único (segunda onda).

## O que a próxima task precisa saber

- **Faixa A:** (a) trocar os destinos en-US em `radiant-app/src/config/legal.ts` quando as páginas en-US forem publicadas; (b) unificar `Golden` e `Gold Card`; (c) avaliar o título da m09 com o tecnólogo; (d) as capturas en-US da seção 4 do roteiro da Apple saem depois da EUA-A9.
- **EUA-B11:** os roteiros dizem o que é pronto ou bloqueado em 2026-12-04; a lista final de lançamento deve remedir cada pendência da seção 1, não copiar o estado.
- **Quem executar o roteiro:** a ordem importa em dois pontos: o rascunho de envio se monta pelas assinaturas e pelo grupo, com a versão por último; e a disponibilidade nos EUA é o último passo, depois da aprovação.
