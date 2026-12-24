# TRI-D3: cenas de aliasing e circuito fechado

Medido em 2026-12-24, na branch `trilha/d3-cenas-aliasing-e-circuito`. Blender 5.3.0, EEVEE, 32 amostras,
1080×810 a 30 fps. Render feito fora do repositório, com os mesmos arquivos de script que entraram nele.

## Os acabamentos

| Pedido | O que mudou no script | O que se vê |
| --- | --- | --- |
| Moeda 3 de frente na comemoração | a terceira moeda acende e pula, sem a volta que a punha de lado | "3" legível no quadro 244 |
| Faixa vazia no topo do circuito | o alvo da câmera desceu 0,4 em todas as poses; distância e ângulos iguais | altura livre no topo: 7% no quadro mais cheio (antes, 13%) e 14% na última pausa (antes, 20%). A base livre foi de 14% para 20% |
| Gancho na ponta direita da onda azul | a onda acaba na descida, na mesma altura em que começa | as duas pontas simétricas, sem gancho |
| Emenda com o fundo do app | o piso se mistura à cor de fundo até a borda (`some_na_borda`) | sem emenda, inclusive com o contraste exagerado |

O circuito não foi aproximado: na comemoração, as mãos dos robôs já encostam nas laterais do quadro.

## A emenda, medida

Diferença média, em níveis de 0 a 255, entre uma faixa de 4 px na borda do MP4 leve e `#13151c`, no vídeo
inteiro. A faixa do topo, que nunca teve emenda, serve de controle: o que ela marca é da compressão.

| Vídeo | Base | Esquerda | Direita | Topo |
| --- | --- | --- | --- | --- |
| Circuito, amostra | 22,89 | 17,50 | 7,37 | 2,88 |
| Circuito, final | **2,98** | 2,57 | 4,59 | 2,75 |
| Aliasing, amostra | 34,15 | 18,49 | 5,50 | 2,62 |
| Aliasing, final | **2,67** | 2,41 | 2,78 | 2,59 |

O 4,59 do circuito à direita é a mão do robô âmbar na comemoração, não o piso.

## As pausas, medidas no arquivo final

Quadros-chave lidos com `ffprobe` e quadros vizinhos comparados depois de decodificados. O cadastro usa o
fim do último quadro parado do script; o vídeo segue parado por pelo menos mais um quadro nas duas primeiras.

| Vídeo | Duração | Peso | Quadros-chave das pausas | Trechos parados |
| --- | --- | --- | --- | --- |
| `aliasing-em-fase` | 9,733 s, 292 quadros | 674.551 bytes | 2,033 / 5,500 / 9,100 | 2033–2700, 5500–6267, 9100–9733 ms |
| `confirmacao-em-circuito` | 9,467 s, 284 quadros | 681.155 bytes | 2,567 / 5,367 / 8,833 | 2567–3233, 5367–6033, 8833–9467 ms |

A maior diferença média entre quadros vizinhos dentro das pausas é 0,052 nível; no quadro anterior a cada
pausa, de 0,416 a 0,586. Os scripts também conferem que nenhum objeto, material ou luz se move ali.

## O kit

As funções das duas cenas entraram em `kit_radiant.py` só por acréscimo, e `some_na_borda` é desligada por
padrão. Um quadro de cada cena antiga (inverso do quadrado, 140; mediana, 182), renderizado com o kit de
antes e com o kit fundido, saiu com os pixels idênticos.
