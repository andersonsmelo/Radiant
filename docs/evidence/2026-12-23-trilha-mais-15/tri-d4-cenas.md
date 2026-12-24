# TRI-D4: barreira na triagem, marca na matriz e tempo em comum

Medido em 2026-12-24, na branch `trilha/d4-cenas-m36-m38`. Blender 5.3.0, EEVEE, 32 amostras,
1080×810 a 30 fps. Render feito fora do repositório, com os mesmos arquivos de script que entraram nele.
`kit_radiant.py` não mudou.

## A barreira é o arquivo aprovado

O dono aprovou a amostra `barreira-na-triagem-leve.mp4` em 2026-12-24. O MP4 versionado é cópia dela, sem
novo render: os dois têm SHA-256 `5bbcb18876443dfe64ebe2e7e35117f17d915ddab2c44a92b8a908af797f270b`.
`cena_barreira.py` também é igual, byte a byte, ao script que a gerou.

## As pausas, medidas no arquivo final

Quadros-chave lidos com `ffprobe`; trechos parados achados comparando quadros vizinhos decodificados. O
cadastro usa o fim do último quadro parado do script.

| Vídeo | Duração | Peso | Quadros-chave das pausas | Pausas no cadastro |
| --- | --- | --- | --- | --- |
| `barreira-na-triagem` | 9,600 s, 288 quadros | 466.941 bytes | 2,567 / 6,033 / 8,900 | 2567–3200, 6033–6667, 8900–9600 ms |
| `marca-na-matriz` | 9,600 s, 288 quadros | 485.248 bytes | 2,500 / 5,500 / 8,900 | 2500–3133, 5500–6133, 8900–9600 ms |
| `tempo-em-comum` | 9,500 s, 285 quadros | 262.567 bytes | 2,433 / 5,433 / 8,800 | 2433–3067, 5433–6067, 8800–9500 ms |

A diferença média entre quadros vizinhos nos trechos parados fica em até 0,009 nível. A exceção é a segunda
pausa do tempo em comum, com 0,089: o trecho medido segue até 6267 ms e já inclui o começo da descida, depois
do fim cadastrado. Os scripts conferem que nenhum objeto, material ou luz se move dentro das pausas.

## O que cada script confere sozinho

- **Marca na matriz:** 13 células no losango (1, 3, 5, 3, 1); a placa não se move enquanto a etiqueta sai;
  a etiqueta está fora do quadro na segunda pausa; a placa está de frente na terceira.
- **Tempo em comum:** a barra azul vai de 0 a 4 e a âmbar de 3 a 6 na régua, descontada a junta de 0,01; no
  fim as duas ocupam a mesma faixa. As barras só se movem na vertical durante a união.

## A borda do quadro

Diferença média, de 0 a 255, entre a faixa de 4 px na borda do MP4 leve e `#13151c`, no vídeo inteiro.

| Vídeo | Base | Esquerda | Direita | Topo |
| --- | --- | --- | --- | --- |
| Barreira | 2,32 | 2,31 | 2,21 | 2,32 |
| Marca | **14,64** | 2,15 | 2,33 | 2,52 |
| Tempo | 1,93 | 1,74 | 1,90 | 2,62 |

O 14,64 não é o piso: na aproximação final, a parte de baixo da placa sai pela base do quadro.
