# Cenas do `explainer` no Blender

Cada vídeo mudo de `radiant-app/assets/content/rtg-2026/animacoes/` sai de um script daqui:
`kit_radiant.py` (cores, luz, palco, câmera, peças) mais um `cena_<nome>.py`. Nada é
desenhado à mão. O `.blend`, os quadros do render e o MP4 pesado não entram no git.

Precisa do Blender, do `ffmpeg` e das dependências do app instaladas: a fonte Sora é lida
de `radiant-app/node_modules/@expo-google-fonts/sora`.

```bash
export SAIDA_ANIMACOES=/caminho/fora/do/repositorio   # quadros, .blend e MP4
B=/Applications/Blender.app/Contents/MacOS/Blender

$B -b -P scripts/content/animacoes/cena_inverso.py -- "60,140" 50 16 testes    # dois quadros de prova
$B -b -P scripts/content/animacoes/cena_inverso.py -- tudo                     # render inteiro
scripts/content/animacoes/finalizar_inverso.sh                                 # MP4 leve e folha de contato
```

As outras são iguais: `cena_mediana.py`, `cena_aliasing.py`, `cena_circuito.py`, `cena_barreira.py`, `cena_marca.py` e
`cena_tempo.py`, cada uma com o seu `finalizar_<nome>.sh`.

Desde 2026-12-25 há mais doze, do mesmo jeito: `anodo`, `atenuacao`, `coincidencia`, `colimador`, `detector`,
`histograma`, `penumbra`, `pulsada`, `relaxacao`, `teste`, `tomografo` e `tubo`. As peças novas de cada uma estão
dentro do próprio `cena_<nome>.py`, não no kit. No mesmo dia entraram mais sete: `ciclo`, `compressao`, `dap`,
`filtros`, `lut`, `retificacao` e `trte`. `amostra_medalha.py` é uma amostra parada (Cycles, PNG com
transparência) da medalha da trilha, à espera do aceite do dono; não entra no app.

**Uma cena por vez:** o render ocupa a máquina e derruba o prazo dos validadores do Loop.
Tempo medido em 2026-12-23: 16 min o inverso do quadrado, 8 min a mediana. Em
2026-12-24: 6 min o circuito, 5 min o aliasing, a barreira e o tempo em comum, 4 min a marca na matriz.

## Regras de uma cena

- 1080×810, 30 fps, 7 a 11 s, sem áudio e sem palavras; algarismos e unidades podem.
- Uma pausa parada de cerca de 0,6 s no fim de cada passo. O script confere que nada se
  move nela (linhas `PAUSA`), e o `finalizar` põe um quadro-chave no início de cada uma.
- `palco(..., some_na_borda=True)` leva o piso à cor de fundo do app antes da borda do quadro. O inverso
  do quadrado e a mediana foram refeitos com isso em 2026-12-25.
- MP4 leve de até 800 KiB e quadro parado de até 150 KiB.

## Uma leva de cenas

Como foram feitas as duas levas de 2026-12-25 (19 cenas):

1. **Escolha.** Conceito de aula com diagrama fraco, sem pessoas, sem anatomia e sem imagem de exame. O corpo do
   conceito precisa caber no teto do verificador de aulas (80 palavras nas unidades novas), ou o vídeo não entra.
2. **Um autor por cena.** Ele lê o conceito, as falas e as interações da aula e cria só `cena_<nome>.py` e
   `finalizar_<nome>.sh`. A cena obedece ao que o texto nomeia. Sem editar o kit.
3. **Prova.** Quadros a 50%, um comando por vez, e uma folha montada com `contato.sh`. Quem coordena abre a folha.
4. **Render inteiro**, uma cena por vez, e o `finalizar`. O log precisa trazer todas as pausas como `imóvel`.
5. **Cadastro**, como abaixo, e o texto alternativo do vídeo nos três idiomas em
   `radiant-app/src/localization/diagramCopy.ts` (`videoAlt`).

Tempo de render medido em 2026-12-25: de 5 a 9 min por cena com a máquina livre, 12 a 14 min com provas de outros
autores rodando junto.

A fila de render, o cadastro em lote e a regeneração dos roteiros de captura foram feitos por três scripts que
**não estão no repositório** (`render.sh`, `registrar.mjs` e `roteiros.mjs`, na pasta de saída da máquina do dono).
Trazê-los para cá é o item 9 da [`FILA`](../../../docs/FILA.md).

## Pôr no app

1. Copie o MP4 leve para `radiant-app/assets/content/rtg-2026/animacoes/<id>.mp4`.
2. Extraia o quadro do início de cada pausa. `N` é o índice do quadro, a partir de zero:

   ```bash
   ffmpeg -i <id>.mp4 -vf "select=eq(n\,N),scale=in_color_matrix=bt709:out_color_matrix=bt601:out_range=pc,format=yuvj444p" -frames:v 1 -q:v 3 <id>-1.jpg
   ```

   Sem a troca de matriz, a cor do JPEG sai diferente da do vídeo.
3. Cadastre em `content-manifest/rtg-2026/animacoes.json`: tempos em ms, `sha256Asset` do MP4.
   `endMs` é o fim do último quadro parado.
4. Rode `node scripts/content/build-rtg-batches.mjs`.
5. Para o vídeo aparecer no conceito da aula, ponha `"video": "<id>"` no `concept` da aula, nos três idiomas, no
   lugar de `"visual"`: os dois não convivem. No `explainer`, o campo é `videoId`.
6. Rode `node scripts/qa/figuras-no-simulador.mjs --check`. Se a figura antiga deixou de ser usada, o índice e os
   roteiros de `radiant-app/.maestro/figuras/` precisam ser regenerados.

`medir.py` compara a luminância de pontos de um quadro; foi com ele que se conferiram
as frações 1/4 e 1/9.
