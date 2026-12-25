# Diagramas em código, de g a z (44 itens)

Avaliado em 2026-12-24, somente leitura. Pasta de prova: `/private/tmp/claude-501/s/721381628394/scratchpad/avaliacao/diagramas-g-z/`.

## Como foi visto e medido

- **R** = rendi a spec pelo código do app (`DIAGRAMS` + `diagramSvgAt`, empacotados com esbuild) no Chrome sem janela. Parados: `still0..5.png`. Os 8 com movimento: 5 instantes (0, 0,25, 0,5, 0,75, 1) em `anim0..2.png`. Ampliados: `z1..z3.png`.
- **+C** = abri também a captura do app em `docs/evidence/2026-11-19-figuras/capturas/` (montagem em `capt2.png`).
- Régua: quadros finais das sete cenas aprovadas em `regua.png`.
- **Usos** = posições nas aulas em português (`content-manifest/rtg-2026/aulas/mNN.json`), lista completa em `onde.txt`. EN e ES repetem as mesmas posições. "c" = conceito; "i" = interação tocável.
- Técnica: **código** = SVG escrito à mão na spec; **kit** = cena do kit em código do projeto (`origem: anatomy` em `figuras.json`), sombreado chapado com contorno; **acervo** = vetor licenciado.
- `InteractionFigure.tsx` congela a figura tocável no pôster: numa interação nada se move hoje. Trocar a arte de um item tocável obriga a remedir as regiões, porque a posição está no JSON da aula.

## Contagem

| Nota | Itens |
|---|---|
| A | 0 |
| B | 1 |
| C | 26 (3 deles sem uso em aula) |
| ANATOMIA, nota B | 12 |
| ANATOMIA, nota C | 5 (3 deles sem uso em aula) |

## Tabela

| id | onde aparece (usos) | o que é e técnica hoje | visto | nota | por que | proposta | esforço | prior. |
|---|---|---|---|---|---|---|---|---|
| gestante-campo-e-feixe | m27-05 c (1) | kit, parado: gestante de perfil, tubo, receptor, campo cheio e campo tracejado | R | C | A barriga é um poliedro facetado colado ao tronco, sem rosto; os dois campos são linhas grossas que se cruzam sobre a cabeça e a figura não mostra o fechar do campo, que é a mensagem | vídeo em passos (campo aberto que se fecha ao tórax); depende da decisão sobre figura humana | G | 2 |
| grade-antidifusora | **nenhuma aula (0)** | código, laço 3 s: pontos amarelos, retângulo "paciente", lâminas | R | C | Pontos de ~2 px iguais para primário e espalhado; não se distingue quem passa de quem para; paciente é um retângulo | nada até uma aula pedir; se pedir, vídeo em passos | M | 3 |
| grandezas-de-dose | m21-02 c (1) | código, laço 6 s: três painéis com setas onduladas, bloco e boneco palito | R | C | Boneco de círculo e traços; "órgãos" são quatro elipses azuis; o laço abre e fecha com os painéis vazios | vídeo em passos (mesma energia no bloco; fóton contra partícula; soma ponderada em blocos, sem órgãos modelados) | M | 2 |
| histograma-e-lut | m22-01 c+i; m33-01 a m33-06 c (8) | código, parado: histograma de três grupos e curva em S | R | C | Gráfico plano sem escala. Em m33 é **enchimento**: seis conceitos (mediana, extremo, dispersão, quartis, classes, duas regiões) mostram a mesma figura, que não mostra nenhum deles, e a curva em S sobra em todas | vídeo em passos próprio por conceito em m33; render parado para o rótulo de m22-01 | G | 1 |
| idoso-apoios-e-riscos | m27-04 i, m27-06 i (2) | kit, parado: idoso de costas, barra, banco, degrau, tapete, andador | R | C | Pessoa facetada; objetos de risco alinhados como mostruário; o tapete é um losango amarelo | render parado | M | 2 |
| inverso-do-quadrado | laboratório `inverse-square` em m21-05 i e m26-04 i (2) | código, dirigido pelo controle: triângulo, retângulo e quadrado que cresce | R | C | Cone é um triângulo chapado; a área fica num quadradinho solto no canto; o brilho não cai. A cena aprovada do mesmo tema já existe | sequência de quadros do Blender dirigida pelo código | P | 1 |
| itens-de-emergencia-da-sala | m17-05 i, m17-06 i (2) | kit, parado: porta, carrinho, três painéis, mesa | R | C | O oxigênio é um alvo verde num quadrado e o botão de chamada um disco amarelo: ícones, não objetos reconhecíveis. O item pede justamente reconhecê-los | render parado, com saída de oxigênio e telefone reconhecíveis | M | 2 |
| joelho-frente-e-perfil | m24-02 c+i, m24-06 c+i (4) | acervo (Lynch, CC BY), parado, recolorido | R | C ANATOMIA | Cor chapada sem volume; a patela é branca como o fêmur na frente e azul no perfil, então a cor não identifica o osso | só imagem real licenciada; enquanto isso, igualar a cor da patela | P | 1 |
| linha-do-tempo-tr-te | m29-02 c (1) | código, laço 6,4 s: eixo, pulso, eco, duas chaves | R+C | C | Sem nenhum "TR" ou "TE" na figura; a chave longa se fecha no cursor antes do segundo pulso existir; metade do quadro vazia | vídeo em passos | M | 2 |
| linhas-do-cranio | m25-02 c+i (2) | acervo (domínio público), 5 camadas, parado | R+C | B ANATOMIA | Traço bom e linhas legíveis; as duas linhas quase coincidem no tamanho do celular | manter. **Risco técnico:** a spec tem `<a:midpointstop>` sem o namespace declarado; o app desenha, mas o Chrome recusa o SVG como imagem | P | 3 |
| marcos-de-superficie | m18-05 c+i+i, m18-06 i (4) | acervo (domínio público), parado | R | B ANATOMIA | Vetor detalhado, cor por região coerente | manter | – | 3 |
| monitor-e-padrao-de-teste | m22-03 i+i; m33-07, m34-01, -02, -03, -06, -07, m37-04, m38-04 c (10) | código, parado: monitor de contorno, degraus, quadrados, linhas, janela | R | C | O **item mais repetido do lote**. Monitor sem espessura; "janela" é uma grade azul flutuando; o reflexo é um trapézio cinza. Serve a m22-03; e, com boa vontade, a m34-02; nos outros sete é enchimento: m37-04 fala de seta e camada, m38-04 de tela escura, e a figura não tem nenhuma | render parado para m22-03; vídeo em passos para m34; figura própria ou nenhuma em m33-07, m37-04 e m38-04 | G | 1 |
| nivel-de-referencia | m32-05 i (1) | código, parado: doze barras e linha tracejada | R | B | Gráfico plano, mas é um gráfico: lê-se em um segundo e o rótulo funciona | manter; refazer só junto com m33, no mesmo kit de barras | P | 3 |
| osso-longo | m18-02 i (1) | acervo (Servier), parado | R | B ANATOMIA | Sombreado de duas tintas, partes claras; sobra dois terços do quadro | manter | – | 3 |
| ossos-do-pe | m24-01 i (1) | acervo (Togopic), parado | R | B ANATOMIA | Volume e cor por grupo coerentes | manter | – | 3 |
| pelve-de-frente | m24-04 i (1) | acervo (Servier), parado | R | B ANATOMIA | Boa forma; tudo azul, só a sínfise se separa | manter | – | 3 |
| pelve-de-frente-recorte | m24-04 i (1) | acervo (Servier), recorte do anterior | R | B ANATOMIA | Ampliação legível | manter | – | 3 |
| ponderacoes-no-encefalo | **nenhuma aula (0)** | código, parado: três elipses concêntricas com "borboleta" | R | C ANATOMIA | Imagem de exame desenhada por código, o que a regra do dono proíbe; parece um olho | retirar do registro (decisão do dono); nunca refazer em 3D | P | 3 |
| pontos-de-contato-da-sala | m17-04 i (1) | kit, parado: porta, receptor, tubo, mesa, comando | R | C | Tudo no mesmo cinza-azulado; a manopla e a maçaneta, que são a resposta, ocupam poucos pixels; o tubo fica suspenso num trilho solto | render parado, com material distinto nas superfícies tocadas | M | 2 |
| precessao-rm | **nenhuma aula (0)** | código, laço 4,2 s: cone tracejado e círculo | R | C | Só a vista de cima gira; o cone da esquerda, que é a precessão, fica **parado** nos cinco instantes | nada até uma aula pedir; é o melhor candidato a 3D dos sem uso | M | 3 |
| produto-dose-area | m21-04 c (1) | kit, parado: tubo de teto, câmara, dois campos, paciente | R | C | Dois campos sobrepostos em amarelo translúcido viram um emaranhado; a troca dose por área, que é a aula, não aparece | vídeo em passos (campo pequeno intenso e campo grande fraco com o mesmo mostrador) | M | 2 |
| radiacao-espalhada | **nenhuma aula (0)** | código, laço 3,2 s: traços e retângulo | R | C | Traços soltos; os espalhados nascem espalhados, sem mudar de direção na tela | nada até uma aula pedir; a cena de m26-04 cobre o tema | M | 3 |
| radiografia-de-objeto | m31-06 i (1) | kit, parado: quadro, detector, aparelho móvel, cordão, pessoa | R | C | O quadro é uma "paisagem" de três polígonos; a placa de aviso, de lado, quase some; cordão de um palmo não isola nada | render parado | M | 3 |
| radiografia-roteiro | **nenhuma aula (0)** | código, parado: tórax em PA desenhado | R | C ANATOMIA | Radiografia inventada por código, com costelas em arco repetido e coração em gota | retirar do registro (decisão do dono), mas não apagar o arquivo: `artefatos-de-objeto.ts` e `artefatos-do-detector.ts` o citam; a aula, se vier, usa radiografia real | P | 3 |
| radiografia-veterinaria | m31-01 i, m31-02 i (2) | kit, parado: cão na mesa, três pessoas | R | C | O cão é um rolo marrom com patas de tubo, difícil de reconhecer; luvas são duas bolas azuis que não envolvem mãos | render parado com modelo de cão licenciado | G | 2 |
| raio-x-movel-no-leito | m25-05 i (1) | kit, parado: leito, móvel, operador, acompanhante, leito ao fundo | R | C | Cena miúda no terço central. O operador, que é a resposta "sem risco", está com a mão no aparelho, e a aula manda afastar-se dele, cerca de 2 m | render parado, com o operador afastado | M | 2 |
| realce-e-suavizacao | m22-02 c, m34-05 c (2) | código, laço 7 s: três perfis de borda | R | C | Três linhas finas em um terço de altura cada; não mostra o ruído, que é metade do "preço". Em m34-05 a aula fala de janelas e lacunas, que não estão na figura | vídeo em passos para m22-02; outro para m34-05 | M | 2 |
| relaxacao-t1-t2 | m29-01 c+i (2) | código, laço 7 s: curva que sobe e curva que cai | R+C | C | Correto e legível, mas é figura de apostila: linha sobre cinza, sem dizer o que sobe ou cai; laço abre em gráfico vazio | vídeo em passos no conceito; pôster do mesmo render no rótulo | M | 1 |
| respiracao-diafragma | m20-01 c+i (2) | acervo (Servier) + linha âmbar, **parado**, 415 KB de spec | R | C ANATOMIA | Aula sobre movimento sem movimento; os pulmões terminam em corte reto acima da linha do diafragma | vídeo real licenciado (fluoroscopia ou RM dinâmica) | M | 2 |
| retificacao-de-onda | m19-02 c (1) | código, laço 7 s: três traçados | R | C | As três ondas correm juntas, então a transformação (virar o meio ciclo, depois alisar) nunca acontece na tela | vídeo em passos, na linguagem da cena do aliasing | M | 2 |
| sala-com-riscos | m35-04 c, m35-05 c+i, m36-04 c+i (5) | código, parado: porta, tubo, paciente, dois bonecos palito, biombo, avental | R | C | O pior do lote em uso: bonecos de círculo e retângulo sem braços, paciente em cápsula, avental sem ligação com a cena. m36-04 fala de bancada com ponto cego e a figura não tem bancada | render parado para as duas caças ao risco; câmera própria para m36-04 | G | 1 |
| sala-de-fluoroscopia-espalhada | m26-04 i (1) | kit, parado: raios grossos e tracejados, saiote, operador, biombo | R+C | C | O espalhamento são sete barras amarelas de ponta redonda; no celular viram um leque que cobre tubo e saiote; os raios de cima passam sobre as pernas do paciente | vídeo em passos no conceito (hoje sem figura) + render parado no item | G | 1 |
| seios-da-face-frente | m25-04 i+i (2) | acervo (Servier) sobre rosto em linha, parado | R | B ANATOMIA | Seios claros e tocáveis; rosto genérico em contorno | manter | – | 3 |
| seios-da-face | m25-04 c (1) | acervo (Servier), corte lateral, parado | R | B ANATOMIA | Detalhado; mostra só dois dos quatro grupos que o título anuncia | manter; TC real seria melhor | – | 3 |
| sistema-nervoso | m20-05 i (1) | acervo (Servier), corpo inteiro, parado | R | B ANATOMIA | Bom vetor, mas o corpo ocupa cerca de 28% da largura | manter; recortar mais perto | P | 3 |
| sistema-urinario | m20-04 i (1) | acervo (Servier), parado | R | B ANATOMIA | Legível; um rim escuro e outro claro sem razão didática | manter | – | 3 |
| supressao-de-gordura | **nenhuma aula (0)** | código, parado: dois alvos concêntricos | R | C ANATOMIA | Corte da coxa por código: círculos concêntricos, imagem de exame inventada | retirar do registro (decisão do dono) | P | 3 |
| teste-de-feixe | m32-02 i (1) | kit, parado: tubo, colimador, três lâminas, medidor, mostrador | R | C | Melhor composição do kit, mas o feixe sai das lâminas igual ao que entrou, e o mostrador traz três barras que não se ligam às três lâminas | render parado; se virar vídeo, uma lâmina por passo e a leitura caindo | M | 2 |
| transferencia-maca-mesa | m17-02 i, m17-03 c+i, m35-03 c (4) | kit, parado: maca, mesa, soro, prancha, freios | R | C | O freio é um bloco azul a alturas diferentes: código inventado, não um pedal. Rodas soltas do chassi. O deslize em equipe, que é a aula, não aparece, nem a equipe. Em m35-03 é enchimento | vídeo em passos no conceito + render parado nos itens | G | 1 |
| trato-digestivo | m20-03 i, m20-06 c+i, m26-05 i (4) | acervo (Servier), parado | R | B ANATOMIA | Bom vetor; ocupa um terço da largura, e m20-06 fala de movimento | manter; recortar mais perto | P | 3 |
| trauma-raio-horizontal | m25-06 i (1) | kit, parado: paciente na prancha, colar, feixe, detector | R+C | C | O colar é uma **bola cinza** no lugar do rosto e do pescoço; a aula o descreve como "o anel claro em volta do pescoço" | render parado com colar reconhecível | M | 1 |
| tubo-emitindo | m19-03 c (1) | kit, **parado**: filamento aceso, pontos, feixe | R | C | Chama-se "emitindo" e não emite: elétrons são cinco fileiras de pontos imóveis, o ânodo não gira, o vidro é um contorno azul sem reflexo | vídeo em passos | M | 1 |
| tubo-raios-x | m19-03 i, m19-06 i (2) | kit, parado: o mesmo tubo, com uma fileira de elétrons | R | C | Mesmo modelo chapado; a janela é um anel solto encostado no vidro | render parado do mesmo `.blend` | P | 1 |
| vertebra-tipica | m24-05 i, m28-04 c (2) | acervo (Servier), parado | R | B ANATOMIA | Cores por parte, volume suficiente | manter | – | 3 |

## O que pesa mais que a arte

1. **Figura de enchimento.** 16 posições de conceito mostram algo que o texto não descreve: `histograma-e-lut` em m33-01 a -06 (6), `monitor-e-padrao-de-teste` em m33-07, m34-01, -03, -06, -07, m37-04 e m38-04 (7; m34-02 usa as linhas do padrão e é defensável), `transferencia-maca-mesa` em m35-03, `realce-e-suavizacao` em m34-05 e `sala-com-riscos` em m36-04 (1 cada). Renderizar a mesma figura no Blender não conserta isso: cada conceito precisa da sua, ou de nenhuma.
2. **Seis itens sem uso** em aula nenhuma: `grade-antidifusora`, `ponderacoes-no-encefalo`, `precessao-rm`, `radiacao-espalhada`, `radiografia-roteiro`, `supressao-de-gordura`. Só o registro, a tradução e as specs os citam (`radiografia-roteiro` também aparece em `artefatos-de-objeto.ts` e `artefatos-do-detector.ts`). Não gastar render neles.
3. **O vídeo aprovado `inverso-do-quadrado.mp4` não está em aula nenhuma.** Está cadastrado, mas os `videoId` das aulas são só os outros seis (m33 a m38). A aula natural é m21-05.
4. **Dez itens C em uso têm pessoa em cena** (nove do kit e `sala-com-riscos`). Nas cenas aprovadas os únicos personagens são robôs, e as cenas do kit antigo com pessoas já foram reprovadas pelo dono (`AGENTS.md`, lições de 2026-11-22). Peça ao dono uma amostra aceita (robô como equipe e paciente, ou malha humana licenciada) antes do volume.

## Os 8 que eu refaria primeiro

Vale para todos: 1080×810, sem palavras, pausa de ~0,6 s por passo, regras do `scripts/content/animacoes/README.md`.

### 1. tubo-emitindo (e `tubo-raios-x` do mesmo `.blend`)
Aula: `content-manifest/rtg-2026/aulas/m19.json`, m19-03. Vídeo em passos; o quadro final sem brilho vira o render dos itens tocáveis de m19-03 e m19-06.
1. Tubo de vidro com reflexo; filamento frio, ânodo parado. A alta tensão já está ligada e nada atravessa. Pausa ("sem filamento aquecido, a alta tensão não encontra elétrons").
2. O filamento passa de escuro a laranja; uma nuvem de esferas ciano surge junto dele. Pausa.
3. A nuvem é puxada em jato até o alvo; o ânodo gira; o ponto de impacto acende. Pausa.
4. Sai o feixe âmbar pela janela, volumétrico. Pausa.
5. O filamento fica mais claro, o jato engrossa e um medidor de mA sobe. Pausa final.

### 2. sala-com-riscos
Aulas: `m35.json`, m35-05 (caça ao risco) e `m36.json`, m36-04. Render parado para tocar, mais três passos no conceito.
1. Sala pronta: porta fechada, campo justo no alvo, operador atrás do biombo. Pausa.
2. A porta se abre para o corredor, o campo de luz cresce além do alvo e o acompanhante entra ao lado da mesa. Pausa: é o quadro das regiões tocáveis.
3. O preparo para: a porta fecha, o acompanhante sai, o campo volta ao alvo. Pausa. Este passo só aparece depois da resposta, para não entregá-la.
Manter as cinco regiões atuais e remedi-las. m36-04 pede outra câmera, com a bancada criando o ponto cego.

### 3. histograma-e-lut, começando por m33-05
Aula: `m33.json`, m33-05 ("Barras que se agrupam"). As cenas de m33-02, -03, -04 e -06 reaproveitam as mesmas barras.
1. Quatro barras feitas de cubos contáveis; a mais alta acende. Pausa.
2. As quatro se aproximam em dois pares vizinhos. Pausa.
3. Os cubos de cada par se empilham em uma barra só; nenhum some. Pausa.
4. A barra mais alta agora é a do outro par; o antigo pico fica como contorno apagado dentro do par menor. Pausa final.
Exemplo de contagens que cumpre o texto: 5, 1, 4, 4 → 6 e 8.

### 4. monitor-e-padrao-de-teste, começando por m34-01
Aula: `m34.json`, m34-01 ("Entre dois pontos"). Para m22-03, render parado do monitor com o padrão, mantendo as regiões.
1. Uma régua de 1 mm entra diante da tela. Pausa.
2. Cinco pinos caem sobre ela, do 0 ao 1 mm. Pausa.
3. Os quatro intervalos acendem um a um, com a marca 0,25 mm. Pausa.
4. O contador mostra 4 nos intervalos e 5 nos pinos: um ponto a mais. Pausa final.

### 5. sala-de-fluoroscopia-espalhada
Aula: `m26.json`, m26-04. O conceito hoje não tem figura: entra o vídeo, e o item usa o quadro do passo 2.
1. Mesa com o tubo embaixo e receptor em cima; o feixe primário sobe até o paciente. Pausa.
2. Do paciente saem partículas: muitas e fortes para baixo, do lado do tubo; poucas e fracas para cima. Pausa.
3. O saiote desce entre a mesa e as pernas do operador e as partículas fortes param nele; algumas de cima ainda chegam ao pescoço. Pausa.
4. O operador recua de 1 m para 2 m e a leitura cai de 1 para 1/4. Pausa final.
Cuidado: no item, o quadro precisa mostrar o saiote já no lugar, porque "pernas atrás do saiote" é resposta sem risco.

### 6. relaxacao-t1-t2
Aula: `m29.json`, m29-01. O rótulo usa o quadro final; as cinco posições precisam continuar visíveis.
1. Pulso: duas setas de magnetização, uma âmbar e outra azul, tombam juntas. Pausa.
2. Trilho da esquerda: as colunas sobem; a âmbar chega cedo ao patamar, a azul fica no caminho, e cada uma deixa sua curva como fita sólida. Pausa.
3. Trilho da direita: o sinal cai; a fita âmbar despenca, a azul demora. Pausa.
4. As duas fitas lado a lado; um plano vertical corta ambas no mesmo instante e mostra as alturas diferentes. Pausa final.

### 7. transferencia-maca-mesa
Aula: `m17.json`, m17-03, na ordem do texto.
1. Maca ao lado da mesa, equipe dos dois lados voltada para a pessoa. Pausa (explicar e combinar o sinal).
2. Os pedais de freio abaixam, roda a roda, e uma luz confirma cada um. Pausa.
3. O soro é passado para o lado da mesa, fora do caminho. Pausa.
4. A prancha faz a ponte e a equipe desliza em conjunto, num só movimento. Pausa.
5. Pessoa centrada na mesa, com apoio na cabeça. Pausa final.
Para o hotspot, render parado com uma roda de pedal levantado. O dono da área precisa conferir a técnica antes do volume.

### 8. inverso-do-quadrado (laboratório)
Aulas: `m21.json`, m21-05, e `m26.json`, m26-04. O controle vai de 1 a 4 m em passos de 0,5: são **exatamente sete quadros**, da cena que já existe (`cena_inverso.py`).
1. 1 m: o painel recebe o feixe inteiro, brilho 1.
2. A cada passo, o painel anda no trilho, a área iluminada cresce e o brilho cai com o quadrado (1,5 m: 44,4%; 2 m: 25%; 2,5 m: 16%; 3 m: 11,1%; 3,5 m: 8,2%).
3. 4 m: área de 16 quadrados, brilho de 6,3%.
Não há pausa: o aluno dirige. O brilho se confere com `medir.py`. No mesmo passo, pôr o vídeo aprovado em m21-05.

Na fila logo depois: `trauma-raio-horizontal` (colar que parece bola), `retificacao-de-onda`, `linha-do-tempo-tr-te`.

## Não consegui ver

- **O movimento contínuo no aparelho.** Os 8 itens com movimento foram vistos em cinco instantes cada, não em execução: suavidade e emenda do laço não foram julgadas.
- **As figuras dentro de m33 a m38 na tela.** As capturas de `tri-a9-capturas` que abri (m33, m34 e m36, aula 01) mostram o passo 1, sem a figura. O descompasso vem do texto da aula contra a figura renderizada.
- **Capturas do app dos demais itens:** existem, mas só abri cinco do lote; os outros foram julgados pelo render da mesma spec.
- Nenhum item ficou sem ser visto.
