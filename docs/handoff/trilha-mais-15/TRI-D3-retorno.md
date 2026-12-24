# TRI-D3 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM
- **Branch e PR:** `trilha/d3-cenas-aliasing-e-circuito`, PR em rascunho com base em `trilha/a8-espanhol-lote-3` (número e CI na resposta ao controlador)
- **Run do Loop:** `run-1798128228385-245e3e68` (estado final na resposta)

## Feito

- **Duas cenas versionadas:** `aliasing-em-fase` e `confirmacao-em-circuito`, com script, MP4 leve, um quadro
  parado por pausa e cadastro em `animacoes.json`. O gerador atualizou `rtgAnimations.ts`.
- **Acabamentos:** moeda 3 de frente na comemoração, circuito reenquadrado, onda azul sem gancho e piso sem
  emenda com o fundo do app nas duas.
- **Teste do gerador:** contava 7 pausas fixas; agora conta as do cadastro. Visto falhando com uma pausa a menos.
- **Kit fundido:** as peças das duas cenas entraram em `kit_radiant.py` por acréscimo.

## Verificação

- `EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2: saída 0; 309 suítes e 4.787 testes.
- `node scripts/content/build-rtg-batches.mjs --check`: `ok: true`.
- `node --test scripts/content/*.test.mjs scripts/qa/*.test.mjs`: 590 de 591. Falha só
  `register-source`, que pede o livro local ausente na worktree, como nas tasks anteriores.
- Pausas, emenda e kit medidos em `docs/evidence/2026-12-23-trilha-mais-15/tri-d3-cenas.md`.

## Desvios do pedido e por quê

- O circuito foi recentrado, não aproximado: na comemoração as mãos dos robôs já encostam nas laterais. Na última
  pausa sobram 14% de fundo no topo (antes, 20%) e 20% na base (antes, 14%).
- A onda azul ficou um pouco mais curta que a âmbar. Os quatro pontos de amostra não mudaram.
- O primeiro run (`run-1798127855198-cb4bfb35`) foi fechado sem validar, porque esse teste estava fora da lista.

## Não feito ou não verificado

- As duas cenas dentro do app: não abri simulador. O tocador é o mesmo da TRI-A6.
- O inverso do quadrado e a mediana continuam com a emenda embaixo: não foram renderizados de novo.
- Legendas e descrições das aulas contra os vídeos.

## O que a próxima task precisa saber

- As aulas M34 e M35 trocam `diagramId` por `videoId` na integração, com os mesmos ids. Refaça as descrições
  olhando os quadros parados.
- Para tirar a emenda das duas cenas antigas, passe `some_na_borda=True` ao `palco` e renderize de novo.
- A amostra de `barreira-na-triagem` está fora do git, à espera do dono.
