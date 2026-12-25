# Diagramas animados por código, de `anodo-giratorio` a `foco-e-penumbra` (45 specs)

Medido em 2026-12-24, somente leitura. Nada foi alterado no repositório.

## Como vi e como contei

- **Como vi:** carreguei o `diagramRegistry` real pelo `load-app-contract.cjs`, gerei cada SVG com o `diagramSvgAt` do próprio app e rasterizei no Chrome sem janela. Os 35 sem movimento em um quadro (o pôster); os 10 com movimento em cinco (progresso 0, 0,25, 0,5, 0,75 e 1). Seis foram vistos também ampliados. Folhas nesta pasta: `s0.png`–`s5.png` (parados), `m0.png`–`m2.png` (com movimento), `zoom.png`. Na tabela, "s3" quer dizer `s3.png`.
- **A régua:** quadros parados das sete cenas (`ref.png`) e oito quadros de dois dos vídeos (`ref-mov.png`).
- **Usos:** varredura do valor exato do id em `content-manifest/rtg-2026/aulas/*.json` (português, unidades `m01`–`m38` e `s-*`). Traduções e lotes gerados são cópias e não entram na conta. "conceito" = `concept.visual`; "rotular"/"tocar" = `label`/`hotspot`. A aula é contada a partir de 1 (M19.1 = `m19.json`, primeira aula).
- **Total:** 61 usos em aulas (29 em conceito, 32 em interação), mais 1 na bancada de parâmetros. **15 dos 45 não aparecem em aula nem bancada em uso.**

## O que o lote mostra no conjunto

1. **Quase nada se move.** Dos 45, 10 têm movimento no código. Destes, só **um** anima numa aula (`fluoroscopia-pulsada`, M26.3) e **um** segue o controle da bancada (`blindagem-camadas`, M21.5). Os outros oito estão sem uso. Nas interações o app congela a figura no pôster de propósito (`InteractionFigure.tsx`): os alvos não acompanham o laço.
2. **Os melhores laços estão fora das aulas.** Colimador, tomógrafo girando, detector, eco, atenuação e foco ensinam aulas que hoje **não têm figura nenhuma** (M06.1, M06.4, M10.3, M05.1, M04.3, s-us.2).
3. **O mesmo desenho serve a assuntos diferentes.** Três fichas de ícones e a linha do tempo respondem por 23 dos 61 usos. A cadeia de custódia forense ilustra "Risco residual" e "Mudança de sala"; o fluxo RIS/PACS, com trevo de radiação, ilustra "Atributos visíveis e privados" e "Séries ainda ligadas".
4. **Antigo e novo na mesma aula.** M34.4, M36.1, M37.3 e M38.6 já têm vídeo do Blender e ainda abrem com um destes diagramas no conceito. É onde a diferença mais aparece.
5. **Imagem de exame desenhada ainda em uso.** `artefatos-do-detector` (2 usos) e `artefatos-de-rm` (1 uso) são radiografia e RM inventadas em código, contra a regra do dono. As outras do mesmo tipo já saíram das aulas.

### O que muda na troca (vale para todas as linhas)

- `concept.visual` só aceita id do registro de diagramas. Vídeo hoje só entra como interação `explainer`, com pergunta e de 3 a 6 passos. Para pôr render no conceito é preciso ampliar o contrato, ou retirar o visual e criar o `explainer`.
- Render parado para rotular/tocar cabe no caminho `imageId`. A licença aceita é só `CC0 1.0`, `Domínio público` ou `CC BY x.y`, e o cadastro da arte própria atual ("sem licença de terceiro") não passa: o dono precisa escolher a licença do render.
- Trocar a figura de um item obriga a medir de novo pontos e regiões, e a reescrever `where`, ajuda e retorno, que descrevem o traço atual ("a cápsula com um traço em onda"), nos três idiomas.
- O kit do Blender tem robô, cabeçote de tubo, placas, moedas e tubos; não tem pessoa. As sete cenas com gente dependem de o dono aprovar um manequim. Sugestão: manequim liso e articulado, sem anatomia, amostra única antes das sete.

## Tabela

| id | onde aparece (usos) | o que é e técnica hoje | como vi | nota | por que | proposta | esforço | prioridade |
|---|---|---|---|---|---|---|---|---|
| anodo-giratorio | 2: conceito M19.4, M19.6 | disco, eixo, bloco do cátodo e cone; SVG isométrico importado, parado | s0, zoom | C | A aula diz que o disco gira e o calor se espalha; nada gira, há só uma seta. Disco facetado em gomos de cinza, sem metal. O cone amarelo encosta no bloco do cátodo e parece sair dele | vídeo Blender em passos | M | 1 |
| artefatos-de-objeto | 0 | radiografia de tórax desenhada, com trança, colar, botão e eletrodo | s0 | ANATOMIA | Costelas em arcos repetidos, coração em gota: exame inventado. M23.2 já usa radiografia real | fora de uso: retirar do registro | P | 3 |
| artefatos-de-rm | 1: conceito M34.4 | três ovais com cópias, buraco e dobra | s0 | ANATOMIA | RM simulada com elipses; o "braço" citado no texto é uma elipse. A aula já tem `aliasing-em-fase` no Blender. O texto cita "o terceiro painel" | tirar do conceito e ajustar a frase, ou RM real licenciada | P | 1 |
| artefatos-do-detector | 2: rotular M23.3; tocar M32.4 | tórax desenhado com faixas, linha e mão fantasma | s0 | ANATOMIA | Exame inventado; a mão residual é um contorno de luva; as faixas são retângulos de cinza | radiografia real licenciada. Marca somada sobre imagem real só com o aval do dono | M | 1 |
| articulacao-sinovial | 1: rotular M18.4 | articulação em corte, Servier, recolorida | s0 | ANATOMIA | Acervo legítimo. Contorno preto grosso e azul e ciano chapados destoam do palco novo; peças legíveis | manter | – | 3 |
| bexiga-e-uretra | 1: rotular M26.6 | bexiga aberta, Servier, recolorida | s0 | ANATOMIA | Tudo em azul saturado: parede, interior e trígono quase se confundem; ureteres em ciano neon | manter; rever a recoloração sem mexer na forma | P | 3 |
| blindagem-camadas | 1: bancada M21.5 (`shielding`) | fonte e cinco placas reveladas por uma cortina que segue o controle | m0 | C | Placas são retângulos vazios; a faixa escurecida some no fundo da 4ª em diante. É interativo e parece rascunho | sequência de seis quadros do Blender dirigida pelo controle (0 a 5 camadas) | M | 1 |
| cadeia-de-custodia | 6: rotular M31.3; tocar M31.4; conceito M36.3, M37.6, M38.1, M38.2 | cinco cartões com ícones Lucide e setas | s1 | C | Ícone de catálogo em caixa cinza; canto inferior esquerdo vazio. A guarda "armário trancado" é uma pasta com cadeado. Quatro dos seis usos não são custódia | render parado para M31 (caixa lacrada, duas mãos de robô, leitor, livro, armário); tirar dos outros quatro | M | 2 |
| ciclo-de-testes | 7: conceito e rotular M32.1; tocar M32.6; conceito M36.5, M38.3, M38.5, M38.6 | linha com um círculo, três pontos, chave e outro ponto | s1 | C | Metade do painel vazia; "equipamento" não aparece; tamanho e cor do círculo carregam todo o sentido. M38.6 já tem `tempo-em-comum` | vídeo em passos e o quadro final como figura tocável | M | 1 |
| circuito-do-gerador | 1: rotular M19.1 | esquema elétrico: rede, transformadores, ponte de diodos, tubo | s1 | C | Correto e legível, mas é símbolo de engenharia para quem está na primeira aula; o caminho da corrente, assunto do texto, não aparece | render parado de bancada com cinco módulos; vídeo depois | G | 2 |
| circulacao-dupla | 2: conceito e tocar M20.2 | esquema das duas circulações, Togopic, recolorido | s1 | ANATOMIA | Ocupa cerca de um terço da largura: o coração fica pequeno no celular. A silhueta branca sai cortada nas coxas | manter; reenquadrar | P | 2 |
| coincidencia-de-campo | 1: tocar M32.3 | dois retângulos sobrepostos | s1 | C | Não há tubo, luz nem receptor: a área comum vira um azul-esverdeado sem dono. Parece diagrama de conjuntos | render parado (e vídeo da mesma cena) | P | 1 |
| colimacao-pediatrica | 1: tocar M27.3 | duas crianças em duas mesas, campo ajustado e aberto; isométrico importado | s1, zoom | C | Cabeça em gomos, sem rosto; mãos em pinça; pés e mesa cortados na borda. O retorno diz "da esquerda" e "da direita", mas as mesas estão uma na frente da outra | render parado com manequim, mesas lado a lado | G | 2 |
| colimador-abrindo | 0 | tubo, duas lâminas e feixe que abre e fecha | m0 | C | Triângulo ocre chapado e lâminas vazias; sem campo no receptor nem espalhamento | vídeo novo para M06.4, hoje sem figura | M | 2 |
| coluna-regioes | 2: conceito e rotular M18.3 | coluna de perfil por cores, Togopic | s2 | ANATOMIA | A coluna ocupa cerca de um décimo da largura; as vértebras cervicais ficam minúsculas para rotular | manter; reenquadrar ou trocar por acervo maior | P | 2 |
| coluna-sagital-e-axial | 1: rotular M28.4 | recorte sagital, Servier | s2 | ANATOMIA | Osso amarelo e medula ciano chapados, contorno preto. O nome promete o plano axial, que não está no quadro | manter, ou imagem real licenciada como no resto da M28 | P | 2 |
| compressao-de-imagem | 2: conceito M22.5, M37.3 | três matrizes de cinza e três barras | s2 | C | Mancha sem assunto; as duas primeiras quase iguais, de propósito, sem nada que mostre a volta ao original. Em M37.3 não trata do tema, e a aula já tem `marca-na-matriz` | vídeo com a matriz do kit para M22.5; tirar da M37.3 | M | 2 |
| compressao-mama | 0 | perfil de mama entre suporte e bandeja, em laço | m0 | ANATOMIA | No meio do laço aparecem duas mamas transparentes sobrepostas, em vez de uma que achata. Mama desenhada por código | não refazer; retirar do registro | P | 3 |
| conferencia-de-identidade | 3: rotular M17.1; conceito M35.1, M36.1 | paciente no leito, profissional com folha, tela | s2 | C | Pessoas facetadas sem rosto; a pulseira é um bloco azul maior que o punho; a cena ocupa o meio e sobra chão. M36.1 já tem `barreira-na-triagem` | render parado; tirar da M36.1 | G | 2 |
| contencao-pediatrica | 2: tocar M27.1, M27.2 | criança na mesa, acompanhante sentado, pessoa em pé, tubo | s2, zoom | C | A faixa é uma placa rígida que não envolve as pernas; o espalhamento são dois arcos tracejados que terminam no peito, como trajetória de bola; rostos sem feição | render parado com manequins | G | 2 |
| contraste-no-corpo | 1: conceito M26.1 | tubo digestivo amarelo e vias urinárias azuis, Servier | s2 | ANATOMIA | Órgãos soltos, um azul e um amarelo só; não mostra o caminho do contraste | manter | – | 3 |
| corpo-inteiro-composicao | 0 | boneco de contorno com linhas de corte e três faixas | s3 | ANATOMIA | Boneco de traço; já trocado por exame real na M30.5 | retirar do registro | P | 3 |
| corte-abdome-superior | 0 | corte axial desenhado | s3 | ANATOMIA | Contornos vazios, sem textura; já trocado por TC real na M28 | retirar do registro | P | 3 |
| corte-pelve | 0 | corte axial desenhado | s3 | ANATOMIA | Ossos em arcos com emendas visíveis; já trocado por TC real | retirar do registro | P | 3 |
| corte-pescoco | 0 | corte axial desenhado | s3 | ANATOMIA | Parece máscara: vértebra e tireoide em contorno; já trocado por TC real | retirar do registro | P | 3 |
| corte-tomografico-girando | 0 | anel com tubo e detector girando, corpo em elipse | m0 | C | Alvo plano visto de frente; paciente é uma elipse numa barra; giro uniforme sem pausa nem mesa andando | vídeo novo para M10.3 (e s-tc.2), hoje sem figura | M | 1 |
| cranio-de-perfil-ossos | 2: rotular e tocar M25.1 | crânio por ossos, LadyofHats | s3 | ANATOMIA | Boa forma e bom tamanho; cores saturadas | manter | – | 3 |
| dano-ao-dna | 1: rotular M21.1 | escada reta com cortes, onda e molécula de água | s3 | C | O DNA é uma escada deitada, sem hélice; o fóton direto é linha ondulada e o indireto é escadinha; o corte são sinais de maior e menor | vídeo em passos e o quadro final como figura tocável | M | 1 |
| decaimento-radioativo | 0 (modelo `decay` da bancada existe, nenhuma aula o usa) | colunas de pontos que apagam | m1 | C | O controle apaga as colunas anteriores em vez de transformar os átomos: parece gráfico de barras | sequência de sete quadros só se alguma aula usar (candidata: s-mn.1) | M | 3 |
| detector-convertendo | 0 | três camadas com tracinhos caindo | m1 | C | Três barras iguais; luz e carga se distinguem só pela cor do traço, e nada se transforma | vídeo novo para M05.1, hoje sem figura | M | 2 |
| dosimetro-no-corpo | 2: rotular M21.3; tocar M21.6 | profissional com avental e quatro dosímetros | s4 | C | O dosímetro de tronco é uma placa do tamanho do peito e o anel é um disco maior que a mão; óculos em arame; pernas cortadas | render parado com o manequim; dosímetros em escala, com aproximação | G | 2 |
| dxa-dois-feixes | 2: rotular e tocar M30.1 | mesa, paciente, fonte, detector e dois feixes | s4 | C | Os feixes são duas barras sólidas que terminam no corpo; não se vê a fonte sob o tampo ligada a eles; braço e coluna em caixas cinza | render parado; vídeo depois | M | 1 |
| dxa-interferencias | 0 | coluna torta desenhada com zíper e caixas | s4 | ANATOMIA | Exame inventado; já trocado por exame real | retirar do registro | P | 3 |
| dxa-posicionamento | 2: tocar M30.3; conceito M30.6 | duas mesas vistas dos pés | s4 | C | Pernas dobradas viram dois cotos; a faixa é um traço em L que não abraça o pé; o giro do quadril não se percebe | render parado com manequim articulado; conferir o giro com o texto | G | 2 |
| dxa-regioes-de-interesse | 0 | coluna e fêmur em contorno, com caixas | s4 | ANATOMIA | Exame inventado; já trocado por exame real | retirar do registro | P | 3 |
| eco-ultrassom | 0 | pulso desce, volta como eco | m1 | C | O pulso é um tracinho; metade do quadro é cinza vazio; nos extremos do laço não há nada | vídeo novo para s-us.2, hoje sem figura | M | 2 |
| espectro-de-raios-x | 1: rotular M19.5 | gráfico do espectro com picos e filtração | s4 | B | É gráfico, e gráfico se lê em 2D. Eixos, curva e picos claros | manter; vídeo de kV, mAs e filtração é acréscimo, não conserto | – | 3 |
| esqueleto-axial-apendicular | 2: conceito e rotular M18.1 | esqueleto por cores, domínio público | s5 | ANATOMIA | Forma boa; cortado nos joelhos, e o corpo ocupa cerca de 40% da largura | manter | – | 3 |
| feixe-atenuando | 0 | feixe por blocos, faixa de cinza embaixo | m1 | C | Pontinhos amarelos sobre retângulos; pixels da faixa final já prontos desde o início: não há causa e efeito | vídeo novo para M04.3, hoje sem figura | M | 2 |
| femur-proximal-e-quadril | 1: rotular M24.3 | fêmur e pelve, Servier | s5 | ANATOMIA | Peças grandes e legíveis; amarelo e azul saturados com contorno preto | manter | – | 3 |
| fluoroscopia-cadeia | 1: rotular M26.2 | sala com arco, paciente, operador, monitor, pedal | s5, zoom | C | O monitor mostra um círculo com um risco; o pedal é uma caixa solta ao lado do pé; arco em barras finas sem ligação clara com o tubo | render parado; vídeo da mesma cena | G | 1 |
| fluoroscopia-pulsada | 1: conceito M26.3 | dois gráficos revelados por cursor e um monitor | m2, zoom | C | Único laço vivo numa aula. O cursor passa do fim dos eixos e atravessa por trás do monitor. A imagem na tela é uma bolinha com haste e nunca muda, então "imagem retida" não se vê | vídeo Blender em passos | M | 1 |
| fluxo-de-pesquisa | 3: rotular M31.5; conceito M36.2, M36.6 | cinco cartões com ícones Lucide | s5 | C | Mesmo molde da custódia; comitê de ética vira folha com visto. Em M36.2 e M36.6 não ilustra o tema | render parado para M31.5; tirar das outras duas | M | 3 |
| fluxo-ris-pacs | 7: rotular M22.4; tocar M22.6; conceito M35.2, M35.6, M37.1, M37.2, M37.5 | cinco cartões com ícones Lucide | s5 | C | Mesmo molde. O equipamento é um trevo de radiação e a estação é um notebook; o pedido que viaja, assunto do texto, não existe | vídeo em passos e o quadro final como figura tocável | G | 1 |
| foco-e-penumbra | 0 | foco cresce e a borda da sombra alarga | m2, zoom | C | Geometria certa, mas o objeto é um palito e a penumbra é uma faixa de poucos pontos no pé do quadro | vídeo novo para M06.1, hoje sem figura | M | 2 |

**Contagem:** A = 0; B = 1; C = 25; ANATOMIA = 19; N/A = 0. Total 45.

## Os oito que eu refaria primeiro

Critério: uso em aula, distância entre o que o texto ensina e o que se vê, e nenhuma dependência de pessoa modelada, salvo onde dito. Todos sem palavras, com pausa parada no fim de cada passo.

### 1. `anodo-giratorio` — `content-manifest/rtg-2026/aulas/m19.json`, aula 4, "O ânodo e o calor"
1. Disco de tungstênio parado, com a pista em anel na borda; o filamento acende. Pausa.
2. Elétrons (contas ciano) batem na pista; o ponto focal fica incandescente e sai um feixe âmbar estreito. Pausa.
3. Com o disco parado, o calor cresce num ponto só, até o branco. Pausa.
4. O disco gira: o ponto focal fica no mesmo lugar do espaço e o brilho se espalha pelo anel inteiro, mais fraco. Pausa.
5. O ponto focal diminui com a mesma energia: a mancha fica menor e mais intensa. Pausa.

Serve também à aula 6 (M19.6), que fala de sinais e aviso; lá o visual pode sair.

### 2. `fluoroscopia-pulsada` — `m26.json`, aula 3, "Pulsar e reter a imagem"
1. Tubo embaixo, receptor em cima, monitor ao lado; feixe contínuo aceso e uma fita âmbar cheia se enrolando como linha do tempo. Pausa.
2. O feixe passa a piscar: a segunda fita recebe blocos com vãos do mesmo tamanho de tempo. Pausa com as duas fitas lado a lado.
3. Menos pulsos no mesmo tempo: os vãos crescem e o total de blocos cai. Pausa.
4. O pedal solta e o feixe apaga, as fitas param; o monitor continua aceso com o último quadro. Pausa.

No monitor vai um objeto de teste geométrico, nunca anatomia.

### 3. `dano-ao-dna` — `m21.json`, aula 1, "Do fóton ao DNA"
1. Dupla hélice inteira no palco, com moléculas de água em volta. Pausa.
2. Ação direta: um fóton âmbar atinge a hélice e o ponto de impacto acende. Pausa.
3. Ação indireta: outro fóton atinge a água, solta-se um radical luminoso, que chega à hélice. Pausa.
4. Quebra simples: uma fita se abre e a outra segura. Pausa.
5. Quebra dupla: as duas fitas se abrem perto uma da outra e o trecho se separa. Pausa.

O item de rotular pede os cinco alvos juntos no mesmo quadro: é um render à parte, da mesma cena. A hélice precisa girar para a direita, com revisão de quem confere conteúdo. Não mostrar reparo como certeza.

### 4. `blindagem-camadas` — `m21.json`, aula 5, "Distância e blindagem em números" (bancada `shielding`)
Seis quadros, um por parada do controle, com a mesma câmera e a mesma luz:
1. Zero camadas: cabeçote, feixe cheio e placa medidora no brilho máximo.
2. Uma camada: a primeira placa desce no trilho; o feixe depois dela e a medidora caem à metade.
3. Duas camadas: um quarto.
4. Três camadas: um oitavo, a meta do exercício.
5. Quatro e cinco: 1/16 e 1/32, ainda visíveis e nunca zero.

Passar entre quadros com transição curta e respeitar "reduzir movimento". Conferir as frações com `medir.py`, como no inverso do quadrado. Pede um caminho novo no `ParameterLabStepRenderer`, que hoje só chama `DiagramView`; `inverse-square` ganha com o mesmo caminho.

### 5. `ciclo-de-testes` — `m32.json`, aula 1, "Aceitar, acompanhar, consertar"
1. Aparelho novo sobre a base; a placa de teste passa por ele e um selo grande de aceito encaixa no trilho. Pausa.
2. Um padrão de referência é guardado ao lado. Pausa.
3. O trilho anda: três testes pequenos repetem a medida e encostam na referência; os três batem. Pausa.
4. Um teste não bate; o aparelho apaga e a chave entra em cena. Pausa.
5. O teste depois do conserto bate com a referência e o aparelho volta a acender. Pausa.

O quadro final traz os quatro alvos do item de rotular. Nas aulas M36.5, M38.3, M38.5 e M38.6 o visual sai: não é o tema delas.

### 6. `fluxo-ris-pacs` — `m22.json`, aula 4, "O caminho do pedido"
1. No balcão de cadastro nasce uma ficha com um símbolo próprio. Pausa.
2. A ficha corre pelo trilho e aparece igual na lista de trabalho do equipamento. Pausa.
3. O equipamento produz uma placa de imagem, e o mesmo símbolo gruda nela. Pausa.
4. A placa entra na estante do arquivo. Pausa.
5. A estação busca a placa e acende, com o símbolo igual ao da ficha. Pausa.

O símbolo que não muda é a ideia da aula: "o pedido chega como foi registrado". O mesmo trilho parado serve à M22.6. Nos três conceitos da M37 o visual sai. Nos dois da M35 o texto fala do fluxo do pedido ao arquivo: ali o render parado do trilho pode ficar.

### 7. `coincidencia-de-campo` — `m32.json`, aula 3, "A luz e o feixe coincidem?"
1. Cabeçote sobre o receptor; o campo de luz amarelo cai na placa. Pausa.
2. Marcadores brancos pousam nos cantos e no centro da luz. Pausa.
3. O campo de radiação acende em azul, exatamente em cima. Pausa.
4. Em outro teste, o azul sai deslocado: sobra uma faixa só com luz e outra só com radiação. Pausa.

O quarto quadro é a figura do item de tocar. É a cena mais barata das oito: cabeçote e placa já existem no kit.

### 8. `corte-tomografico-girando` — `m10.json`, aula 3, "Cadeia de aquisição da TC"
Está sem uso hoje; entra porque a aula não tem figura e o movimento é o próprio conteúdo.
1. Gantry em três quartos, com a carcaça translúcida: tubo e detectores frente a frente. Um objeto de teste cilíndrico na mesa. Pausa.
2. Localização: conjunto parado, a mesa anda, e duas marcas definem início e fim. Pausa.
3. Modo axial: a mesa para, o conjunto dá uma volta; a mesa avança; outra volta. Pausa.
4. Modo helicoidal: a mesa anda sem parar enquanto o conjunto gira, e o rastro forma uma hélice. Pausa.
5. As medidas viram uma pilha de cortes; um cubinho se destaca de um deles, o voxel. Pausa.

**Logo depois:** `fluoroscopia-cadeia` e `dxa-dois-feixes`, prioridade 1 que ficou de fora por depender do manequim.

## Ganho rápido, sem render

Rever os quatro conceitos que ficam ao lado de vídeo do Blender. Em M36.1, M37.3 e M38.6 o texto não cita a figura, então basta tirar o campo `visual` e regenerar os lotes. Em M34.4 o texto cita "o terceiro painel" e precisa mudar junto, nos três idiomas.

## Não consegui ver

- **Nenhum item deixou de ser visto.** Os 45 foram renderizados.
- **Na tela do aparelho:** não subi simulador, por regra. O render saiu do Chrome, e não do `react-native-svg`; cor e recorte podem variar um pouco.
- **Em movimento contínuo:** vi os dez laços em cinco quadros cada, não rodando. Ritmo e suavidade não foram julgados.
- **Selo e marcador do app sobre as figuras tocáveis:** não avaliados aqui.
- **Precisão anatômica das figuras de acervo:** avaliei aparência e legibilidade, não anatomia.
