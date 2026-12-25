# Aulas e bancada: avaliação de 2026-12-24

Somente leitura. "Usos" = conceitos ou interações no pt-BR (`content-manifest/rtg-2026/aulas/mNN.json`), contados por script.
Prova visual nesta pasta: `*-folha.png` (12 quadros por vídeo), `inicio-e-fim-368pt.png` (tamanho de celular), `recortes-1x1.png`,
`emenda-exagerada.png`, `medidas.txt`, `cenas-limpas.png` (22 cenas do kit), `cap-*.png` (capturas do app), `v3.png`.

## 1. Tabela

### Vídeos Blender (tela `explainer`)

| id | onde aparece | o que é hoje | como vi | nota | por quê | proposta | esforço | prio |
|---|---|---|---|---|---|---|---|---|
| inverso-do-quadrado | **0 aulas.** Só no cadastro, na amostra do Storybook e em testes | vídeo, 10,4 s, 4 pausas | folha, recorte, captura, medida | B | Emenda confirmada: borda de baixo a 16,1 níveis do fundo (pior quadro 24,9; as cenas novas ficam em ~2). Também à esquerda (7,9) e à direita (5,4). Na pausa 4 os discos "1 m/2 m/3 m" ficam com cerca de 6 pt de altura no celular; a fonte encolhe para um canto e o assunto vai para a direita. Os pontos brancos no painel de 3 m parecem furos | re-render com `some_na_borda=True`, câmera mais fechada na pausa 4, discos maiores; e **usá-lo** (ver lab-inverse-square) | P | 1 |
| mediana-em-fila | 1: m33-01 | vídeo, 9,6 s, 3 pausas | folha, recorte, captura no app, medida | B | Emenda embaixo (15,6; pior quadro 30,6) **e à esquerda (18,0)**, que o README não cita: a poça azul bate na borda e o quadro vira cartão. Poças branca e âmbar cortadas embaixo. Grão visível na sombra sob o disco 90. Passo 2 é uma fila sem foco | re-render com `some_na_borda=True`, mais amostras na sombra | P | 1 |
| aliasing-em-fase | 1: m34-04 | vídeo, 9,7 s, 3 pausas | folha, recorte, medida | A | Sem emenda (1,8). Defeitos menores: a onda azul do passo 3 escurece até quase sumir no celular, e a comparação depende dela; grão na base azul junto ao poste | manter; se reabrir, clarear a onda azul do passo 3 | P | 3 |
| confirmacao-em-circuito | 1: m35-03 | vídeo, 9,5 s, 3 pausas | folha, medida | A | Sem emenda (2,3). Números das moedas com cerca de 5 pt; as mãos encostam na lateral na comemoração; terço de baixo vazio | manter | P | 3 |
| barreira-na-triagem | 1: m36-01 | vídeo, 9,6 s, 3 pausas | folha, recorte, medida | A | Sem emenda (2,3). A esteira se dissolve em preto à esquerda, visível em 1:1. Os cantos retidos, que são a lição, ficam atrás do cubo: só duas marcas amarelas pequenas os mostram | manter; se reabrir, câmera um pouco mais frontal na pausa 3 | P | 3 |
| marca-na-matriz | 1: m37-03 | vídeo, 9,6 s, 3 pausas | folha, recorte, captura no app, medida | A | Os 14,6 na base são a placa saindo do quadro no fim, não o piso. O corte seco da placa destoa das outras. Etiqueta quase encosta no topo no passo 1 | manter | P | 3 |
| tempo-em-comum | 1: m38-06 | vídeo, 9,5 s, 3 pausas | folha, recorte, medida | B | A mais fraca das sete. Câmera ortográfica de frente e sem profundidade de campo (`cena_tempo.py:62`): lê-se como gráfico 2D com chanfro. No passo 3 o trecho comum vira dois blocos quase brancos e perde a cor das barras. "min" ilegível no celular. Início é um quadro vazio | refazer câmera a 3/4 leve, trecho comum em azul e âmbar vivos, "min" maior | M | 2 |

**Pausas:** nenhuma se move. Diferença máxima entre quadros vizinhos nas 22 pausas: 0,016 nível; logo antes delas, 0,76 a 1,43.
**Compressão e serrilhado:** sem blocos nem serrilhado visíveis em 1:1; só o grão de sombra citado.

### Tocador e renderizadores

| id | onde aparece | o que é hoje | como vi | nota | por quê | proposta | esforço | prio |
|---|---|---|---|---|---|---|---|---|
| tocador do explainer (iOS) | 6 aulas (m33 a m38) | vídeo pelo Skia, com JPEG da pausa por baixo | código e capturas | B | Pelo código, na abertura o quadro de baixo é o da **pausa do passo 1** (`ExplainerVideo.tsx`: `still = moving ? view.from : view.index`, com `from: 0`): mostra o fim e depois salta para o início. "Repetir" tem o mesmo salto. Não vi rodando. "Voltar", "Repetir" e "Avançar" são iguais às fichas de resposta; o progresso é só o texto "Etapa 1 de 3" | incluir o quadro 0 como pôster da abertura; fusão curta; pontos de progresso | P | 1 |
| explainer parado (Android e reduzir movimento) | as mesmas 6 | JPEGs trocados por opacidade 0/1 | código e captura | C | No Android **não há animação** (`explainerPlays` = só iOS). A troca é um corte seco: o objeto e a câmera saltam de lugar | testar o vídeo no Android; sem ele, fusão de ~200 ms. Em reduzir movimento, só fusão | M | 1 |
| entrada de passo da aula | todas as aulas | troca de conteúdo sem transição | código | C | `LessonFlowScreen` troca o passo e zera a rolagem com `animated: false`. Só alguns formatos usam `EnterView` (conversa, certo/errado, rotular); conceito, múltipla escolha, bancada e explainer entram secos | aplicar o `EnterView` que já existe no nível do passo. Código, não Blender | P | 2 |
| marcas de toque e rótulo | hotspot, label, risk-hunt | contorno ciano e selo numerado | 4 capturas | B | Legíveis, mas com 5 regiões a moldura pesa mais que a cena (m17-06) | manter; rever depois de trocar as cenas | P | 3 |

### Bancada e laboratório

| id | onde aparece | o que é hoje | como vi | nota | por quê | proposta | esforço | prio |
|---|---|---|---|---|---|---|---|---|
| fantoma da exposição | 1: m23-04 i2 | shader SkSL de "joelho estilizado" | capturas | ANATOMIA | Dois cilindros com pontas em sino e uma patela que é um círculo translúcido solto ao lado. Osso desenhado por modelo. O modelo físico e o grão funcionam | decisão do dono: (a) fantoma de controle de qualidade **sem anatomia** (escada de alumínio e furos), ou (b) radiografia real licenciada. As duas pedem reescrever a aula em 3 idiomas | M | 1 |
| bancada de colimação | 1: m23-05 i2 | o mesmo joelho com faixas brancas opacas | capturas | C | Só se vê a imagem ser tapada por retângulos brancos chapados, a coisa mais brilhante da tela. Não há tubo, lâmina nem campo de luz: colimar vira "cortar foto". O joelho é ANATOMIA | sequência de quadros Blender do colimador, dirigida pelo controle, acima da imagem | G | 1 |
| linha de controle | bancada e laboratório | deslizante nativo com − e + | capturas | B | Funciona e é acessível; visual de sistema | manter | P | 3 |
| lab-inverse-square | 2: m21-05 i2, m26-04 i2 | SVG de 320×240 dirigido por `progress` | captura no app e spec | C | Triângulo ocre chapado, bolinha amarela e retângulo azul. A área iluminada, que é a lição, é um quadradinho no canto, sem ligação com o cone. Anda aos saltos de 0,5 m, sem transição. A régua não tem número. O vídeo aprovado do mesmo tema está sem uso | sequência de quadros Blender (7 posições, de 1 a 4 m) dirigida pelo controle | M | 1 |
| lab-shielding | 1: m21-05 i3 | SVG com "cortina" cor de fundo | spec, sem captura | C | Retângulos cinza e faixa amarela que perde opacidade; a placa aparece porque uma cortina corre para o lado, não porque alguém a pôs | sequência Blender (6 estados, 0 a 5 placas) | M | 1 |
| lab-decay | 0 aulas | SVG `decaimento-radioativo` | só código | N/A | Sem uso | nada até uma aula pedir | – | 3 |

### Currículo V3 (não alcançado pelo aluno)

A rota `/licao-hibrida` mostra "conteúdo atualizado"; L1 e L2 só aparecem no Storybook. Não gaste produção aqui antes de decidir se voltam.

| id | o que é hoje | como vi | nota | por quê | proposta | esforço | prio |
|---|---|---|---|---|---|---|---|
| L1, mapa do corpo | SVG de linhas | redesenhei com os caminhos do código (`v3.png`) | ANATOMIA | Boneco de palitos: antebraços dobrados por cima do peito, cabeça solta. "2.5D" sem profundidade nenhuma. "Costas" é espelho com outro contorno; "dorsal" é a mesma figura girada 90°, sem mesa nem gravidade | pessoa real licenciada ou nada | – | 3 |
| L2, silhueta | SVG de linhas | idem | ANATOMIA | Sem cabeça separada, com pernas de ~30 unidades | idem | – | 3 |
| L2, planos, eixos e câmera | polígonos sobre vista só frontal | idem, 3 estados | C | Coronal é um trapézio tracejado; sagital é **uma linha**, porque a câmera nunca sai da frente; o oblíquo é o transversal girado no papel. A espessura são barrinhas laranja no canto. Vista frontal fixa não ensina plano | se a lição voltar: bloco neutro no Blender, câmera a 3/4, placa de vidro que gira e atravessa | G | 3 |

### Cenas do kit isométrico (`scripts/content/figuras`)

Vi as 22 fontes limpas em `cenas-limpas.png`; 4 também em captura do app. Todas **C**. Defeitos comuns: preenchimento chapado com contorno
branco fino, sombra de elipse, tudo no mesmo cinza-azul, feixe como polígono ocre, gente facetada sem rosto. O registro do repositório
já diz que "cena do kit" foi reprovada pelo dono (AGENTS.md, 2026-11-22).

| id | usos | defeito próprio | proposta | esforço | prio |
|---|---|---|---|---|---|
| tubo-emitindo | 1: m19-03 (conceito) | parada, embora a aula descreva uma sequência; elétrons são pontinhos ciano | vídeo em passos | M | 1 |
| tubo-raios-x | 2: m19-03 i2, m19-06 i2 | quase idêntica à anterior; ampola é só um contorno azul, sem vidro | render parado do mesmo modelo | P após o tubo | 1 |
| anodo-giratorio | 2: m19-04, m19-06 (conceito) | giro contado por uma seta; calor é uma fatia amarela | vídeo em passos | M | 1 |
| transferencia-maca-mesa | 4: m17-02 i4, m17-03 conceito e i3, m35-03 | rodas soltas no ar sob a maca, sem estrutura; o bloco do freio, que é a resposta, é um retalho azul | render parado | M | 1 |
| sala-de-fluoroscopia-espalhada | 1: m26-04 i3 | raios como barras ocre grossas; o saiote parece um papel azul no chão | render parado | M | 1 |
| fluoroscopia-cadeia | 1: m26-02 i2 | mesma sala; peças espremidas em ~1/3 do quadro | render parado, mesma sala | P após a sala | 1 |
| teste-de-feixe | 1: m32-02 i2 | lâminas cinza iguais ao resto; feixe quase não muda depois delas | render parado | M | 1 |
| produto-dose-area | 1: m21-04 (conceito) | dois feixes sobrepostos, sólido e tracejado, ilegíveis no app | vídeo em passos: campo pequeno, campo grande | M | 2 |
| dxa-dois-feixes | 2: m30-01 i2 e i4 | os dois feixes são riscos de poucos pixels | render parado | M | 2 |
| conferencia-de-identidade | 3: m17-01 i2, m35-01, m36-01 | pulseira e folha desproporcionais; metade do quadro é parede | render parado | M | 2 |
| itens-de-emergencia-da-sala | 2: m17-05 i2, m17-06 i2 | oxigênio é um alvo verde, botão é um disco amarelo: símbolos, não objetos | render parado | M | 2 |
| pontos-de-contato-da-sala | 1: m17-04 i2 | objetos pequenos e soltos; manopla irreconhecível | render parado, mesma sala | P após a sala da m17 | 2 |
| dosimetro-no-corpo | 2: m21-03 i2, m21-06 i2 | dosímetros são retângulos amarelos; quadro de parede quase vazio | render parado | M | 2 |
| idoso-apoios-e-riscos | 2: m27-04 i4, m27-06 i3 | tapete é um losango ocre; objetos enfileirados, sem sala | render parado | M | 2 |
| colimacao-pediatrica | 1: m27-03 i2 | duas mesas empilhadas; criança da direita cortada; cabeça facetada | render parado | M | 2 |
| contencao-pediatrica | 2: m27-01 i3, m27-02 i2 | espalhamento é um arco tracejado que parece uma ponte | render parado | M | 2 |
| trauma-raio-horizontal | 1: m25-06 i2 | feixe amarelo sobre rosto e colar: tudo no mesmo tom | render parado | M | 2 |
| raio-x-movel-no-leito | 1: m25-05 i4 | cinco focos pequenos; o feixe some entre as camas | render parado | G | 2 |
| radiografia-de-objeto | 1: m31-06 i2 | cavalete, cordão e placa finos demais; quadro disperso | render parado | M | 3 |
| radiografia-veterinaria | 2: m31-01 i2, m31-02 i2 | o cão não se reconhece na escala do app | render parado, com câmera próxima | G | 3 |
| gestante-campo-e-feixe | 1: m27-05 (conceito) | a barriga é uma bola cinza colada ao corpo; dois feixes sobrepostos | render parado; checar com o dono se corpo estilizado é aceito | M | 2 |
| dxa-posicionamento | 2: m30-03 i2, m30-06 | corpos sem cabeça, cortados; joelho em blocos | idem | M | 3 |

### Fluxos e demais figuras

| id | usos | como vi | nota | por quê | proposta | esforço | prio |
|---|---|---|---|---|---|---|---|
| fluxo-ris-pacs | 7: m22-04, m22-06, m35-02, m35-06, m37-01, m37-02, m37-05 | prancha com alvos | C | ícone de biblioteca num quadrado, com setas; repete como ilustração de conceito em 5 aulas | render parado de peças em trilha, um só modelo | M | 2 |
| cadeia-de-custodia | 6: m31-03, m31-04, m36-03, m37-06, m38-01, m38-02 | idem | C | mesmo molde | idem | P após o primeiro | 2 |
| fluxo-de-pesquisa | 3: m31-05, m36-02, m36-06 | idem | C | mesmo molde | idem | P após o primeiro | 2 |
| imagens por `imageId` | 22 ids | listei, não avaliei | N/A | exame e radiografia reais | manter | – | – |
| anatomia de acervo (`receitas/`) | grupo | não abri | ANATOMIA | arte importada, fora do escopo do Blender | manter | – | – |

Contagem de linhas: **A 4, B 6, C 31, ANATOMIA 4, N/A 2** (47).

## 2. Os oito primeiros

Regras para todos: palco e kit atuais, `some_na_borda=True`, sem palavras. Nos itens de toque, recalcule as regiões a partir da projeção da
câmera do Blender e refaça os textos `where` e `alvo`. `concept.visual` só aceita diagrama hoje: os itens 3 e 4 pedem antes uma forma de pôr
vídeo ou imagem no conceito.

**1. Distância (`lab-inverse-square`)**, `m21.json` m21-05 i2 e `m26.json` m26-04 i2. Sequência dirigida pelo controle. A fonte é um **ponto
neutro**, não um tubo: a m21-05 diz "a fonte emite como um ponto", e na m26-04 o que emite é o paciente.
1. A 1 m: o feixe cobre só a placa do detector, acesa por inteiro.
2. O controle afasta o detector sobre uma trilha com marcas de 1 a 4 m; o feixe se abre.
3. A área iluminada cresce em volta do detector, de tamanho fixo, e o brilho nele cai.
4. Cada passo de 0,5 m é uma parada nítida; entre duas paradas, alguns quadros de transição.

**2. Blindagem (`lab-shielding`)**, m21-05 i3. Sequência dirigida pelo controle.
1. Sem placa: feixe cheio até o medidor.
2. Uma placa desce por cima e trava no trilho; depois dela o feixe tem metade do brilho.
3. A segunda e a terceira repetem: um quarto, um oitavo (a resposta).
4. A quarta e a quinta: quase apagado, mas nunca zero.

**3. Tubo de raios X**, m19-03 (conceito) e, com o mesmo modelo parado, m19-03 i2 e m19-06 i2. Vídeo.
1. Ampola de vidro escura, com cátodo e ânodo. Pausa.
2. O filamento aquece e uma nuvem de elétrons aparece em volta dele, parada. Pausa.
3. A alta tensão entra e os elétrons correm até o alvo. Pausa.
4. O filamento fica mais quente: mais elétrons, corrente maior. Pausa.
O feixe de raios X sai do alvo desde o passo 3.

**4. Ânodo giratório**, m19-04 (conceito) e m19-06. Vídeo.
1. Disco parado; os elétrons batem num ponto, que fica incandescente. Pausa.
2. O disco gira: o ponto quente vira um anel morno. Pausa.
3. Close no ponto focal grande: calor espalhado. Pausa.
4. O ponto focal diminui com a mesma energia: mais quente. Pausa.

**5. Colimador da bancada**, `m23.json` m23-05 i2. Sequência de 20 quadros (8 a 27 cm).
1. Cabeçote e lâminas abertas; o campo de luz cobre a placa inteira.
2. O controle fecha as lâminas; as bordas de luz andam juntas na placa.
3. A imagem embaixo mostra a margem clara crescer, em tom menos ofuscante.
4. Entre 17 e 19 cm (o alvo) o campo encosta no objeto; abaixo disso corta a peça da direita.
Depende da decisão sobre o joelho: o enunciado fala em "patela".

**6. Maca e mesa**, `m17.json` m17-02 i4, m17-03 conceito e i3; e m35-03. Render parado, sem dar a resposta por cor ou luz.
1. Maca com estrutura e quatro rodas no chão, ao lado da mesa.
2. Roda da cabeceira com o freio pousado; roda dos pés com o freio erguido, as duas bem visíveis.
3. Linha do soro esticada até a paciente; prancha encostada no pedestal, fora da passagem.
4. Um só quadro serve aos três itens.

**7. Sala de fluoroscopia**, `m26.json` m26-04 i3 e, com a mesma sala, m26-02 i2. Render parado.
1. Tubo sob a mesa, receptor em cima, operador de avental, saiote preso à lateral.
2. Espalhamento forte embaixo, parando no saiote.
3. Raios finos acima da mesa, chegando ao pescoço do operador.
4. Pessoa atrás do biombo, sem raio nenhum.
5. Para a m26-02: a mesma sala sem espalhamento, com pedal e monitor maiores.

**8. Teste de feixe**, `m32.json` m32-02 i2. Render parado.
1. Tubo e colimador no alto.
2. Três lâminas de alumínio, com brilho de metal, no caminho do feixe.
3. Depois de cada lâmina o feixe fica mais fraco.
4. Medidor sobre a mesa, ligado por cabo ao mostrador de três barras.

Fora da fila por serem conserto, não refação: re-render do inverso e da mediana (emenda) e o quadro de abertura do tocador.

## 3. Não consegui ver

- **Movimento no aparelho:** não subi simulador. O salto na abertura do tocador, os cortes no Android e a entrada seca de passo vêm do código.
- **lab-shielding:** nenhuma captura encontrada; julguei pela spec.
- **L1 e L2 no app:** o aluno não as alcança. `v3.png` é redesenho meu com os caminhos do código e cores aproximadas, sem marcadores.
- **Cenas do kit no app:** só 4 das 22 em captura; as outras, pela fonte SVG.
- **Anatomia de acervo:** não abri.
- **Diagramas da fase 3** (gráficos, circuito, espectro): vi de passagem em `fase34.png`, mas não estão em `scripts/content/figuras`; não dei nota.
