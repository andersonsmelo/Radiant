# TRI-D4 — retorno

- **Estado:** CONCLUÍDA; as duas cenas novas aguardam o olhar do dono
- **Pode prosseguir?** SIM
- **Branch e PR:** `trilha/d4-cenas-m36-m38`, PR em rascunho com base em `trilha/d3-cenas-aliasing-e-circuito` (número e CI na resposta ao controlador)
- **Run do Loop:** `run-1798130303649-af1cb95a` (estado final na resposta)

## Feito

- **`barreira-na-triagem` (M36):** versionada como o dono aprovou em 2026-12-24, sem novo render.
- **`marca-na-matriz` (M37) e `tempo-em-comum` (M38):** cenas novas, com script, MP4 leve, um quadro parado por
  pausa e cadastro em `animacoes.json`. O gerador atualizou `rtgAnimations.ts`.

## Verificação

- `EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2: saída 0; 309 suítes e 4.787 testes.
- `node scripts/content/build-rtg-batches.mjs --check`: `ok: true`.
- `node --test scripts/content/*.test.mjs scripts/qa/*.test.mjs`: 590 de 591. Falha só
  `register-source`, que pede o livro local ausente na worktree, como nas tasks anteriores.
- Pausas, bordas e SHA-256 da barreira em `docs/evidence/2026-12-23-trilha-mais-15/tri-d4-cenas.md`.

## Desvios do pedido e por quê

- **Marca:** as pastilhas âmbar entram nos vãos da placa no começo, e no fim cada uma sai um pouco e volta. O
  roteiro não pede isso; mostra que a marca é feita das próprias células, sem camada por cima.
- **Marca:** na aproximação final, as últimas fileiras da placa saem pela base do quadro.
- **Tempo:** a câmera é ortográfica e centrada, com 11 graus de elevação, para as peças terem volume. A leitura
  na horizontal não muda.
- **Tempo:** a meia espessura do minuto compartilhado é na altura da barra, e não na profundidade: de frente,
  as duas metades ficam visíveis.

## Não feito ou não verificado

- As três cenas dentro do app: não abri simulador. O tocador é o mesmo da TRI-A6.
- O aceite do dono para as duas cenas novas.

## O que a próxima task precisa saber

- As aulas M36, M37 e M38 trocam `diagramId` por `videoId` na integração, com os mesmos ids.
- Se o dono reprovar uma cena, a correção é no `cena_<nome>.py`; renderize fora do repositório.
