# Telas e personagens (fora do miolo da aula) — avaliação

Somente leitura; medido em 2026-12-24 no checkout principal (com as mudanças não commitadas que já estavam lá).

**Régua vista:** os 22 quadros parados das sete cenas (`regua.jpg`). O que eles têm e o app não tem: chanfro com brilho especular, sombra de contato no piso, luz de recorte azul/âmbar, material distinto por peça e profundidade de câmera.

## Três achados que mudam a ordem do trabalho

1. **Todas as medalhas de aula mostram o mesmo átomo.** `createProductionCurriculumCatalog.ts:159` grava `theme: 'base'` e os nós não têm tema; `resolveNodeTheme` só aceita os cinco temas válidos e cai em `radiacao`. Nenhum JSON de `content-manifest/` declara tema. São 46 unidades e 291 aulas nos JSON com o mesmo ícone. Tubo, tomografia, ressonância e proteção só aparecem no Storybook e em testes. Renderizar os cinco temas sem ligar o tema à unidade muda **um** ícone no app.
2. **No estado "próxima", o elétron some.** O elétron do átomo é `#2F6BFF`, a mesma cor de `medalColors.unit.face`. Sobre a medalha azul ele parece um corte na órbita (`zoom.jpg`, canto superior esquerdo; também em `s1.jpg`, 71). É o nó mais olhado da Home.
3. **Há três Pixels.** Ícone, splash e loja: robô 3D de jaleco com volume. App: o vetor chapado de `PixelBody`. Vídeo `confirmacao-em-circuito`: um terceiro robô, sem jaleco, com base (`robo()` no kit). Quem abre o app vê o 3D no splash e o vetor segundos depois. O vetor foi aprovado pelo dono em 2026-10-21 (`ADR-2026-10-21-trilha-medalhao-aula-bancada-e-recomeco.md`, item 8: "O render 3D sai do app"). O pedido de 2026-12-24 aponta no sentido contrário, mas não revoga esse item por escrito. `DECISÃO DO DONO`.

## Tabela

Usos = arquivos `.tsx` de produção que montam o componente (grep de `<Nome`, sem testes nem stories). "Folha" = imagem nesta pasta.

| id | onde aparece (usos) | o que é e técnica hoje | como vi | nota | por que | proposta | esforço | prioridade |
|---|---|---|---|---|---|---|---|---|
| P01 Pixel, corpo inteiro | `PixelIllustration` em 8 arquivos: boas-vindas, conclusão de aula, conquista, Home, retorno do quiz, bancada, híbrida, `CastAvatar` | SVG por código, 3 tons, 576×864 | capturas 01, 10, 94; zoom de 2026-10-21 | C | Manga é um traço de 58 com dois riscos por cima, sem cotovelo nem dobra; mão é retângulo arredondado sem dedos; jaleco é um trapézio reto; base é uma elipse chapada. Ao lado do ícone 3D parece outro personagem | render parado do Blender, com fundo transparente, por pose. `DECISÃO DO DONO` | G | 1 |
| P02 Pixel, 4 poses (repouso, apresenta, acena, comemora) | `pixelPoses.ts`; estado escolhe a pose | troca do segmento do braço; tronco e cabeça idênticos | folhas `e1`, `zoom` | C | Só o braço muda: sem inclinação de cabeça, de tronco nem peso. Em `comemora` as mãos encostam nas orelhas e leem como "tapando os ouvidos" | mesmos renders de P01, com tronco e cabeça posados. `DECISÃO DO DONO` | M | 1 |
| P03 Pixel, expressões | `PixelFace` sobre a tela escura, em todos os usos | SVG por cima do corpo | `f1`, `e1` | B | Traço luminoso combina com uma tela e também aparece nas cenas aprovadas. Em 48 pt, neutro, pensativo e preocupado quase não se distinguem | manter em código sobre o render; aumentar a diferença entre as três | P | 2 |
| P04 Pixel, cabeça na trilha | Home (`JourneyHomeScreen`) | recorte do corpo por janela | `zoom` | C | O recorte corta o jaleco em linha reta: sobram duas fatias brancas soltas sob o pescoço, visíveis em 48 pt | render só da cabeça, com corte limpo no pescoço. `DECISÃO DO DONO` | P | 1 |
| P05 Pixel, movimento (flutuar 3,2 s; aceno 14° em 1,6 s) | todos os usos | Reanimated | código e `aceno-1..3` | B | Curva correta e respeita "reduzir movimento". A sombra do chão sobe junto com o corpo, o que anula a ideia de flutuar | manter em código; sombra em camada própria, parada e encolhendo | P | 2 |
| P06 Elenco: Lia, Caio, Duda | `CastAvatar` em 3 arquivos da aula; falas nos JSON pt-BR: Duda 324, Lia 305, Caio 301 | SVG de 64, 5 expressões | `f1` | C | Cabeça é uma elipse, corpo é um arco igual para todos, sombra é um crescente. O tamanho grande (96 pt) expõe o traço de avatar genérico | render parado em busto, 5 expressões. `DECISÃO DO DONO` (elenco também é marca) | G | 2 |
| P07 Paciente (68 falas) | idem | mesma peça, dois rostos trocados pelo nome | `f1` | C | Carla, Dona Marta e Paula são o **mesmo rosto e a mesma roupa** em aulas diferentes: três pessoas, um desenho | render parado, com pelo menos 4 pacientes distintos. `DECISÃO DO DONO` | M | 2 |
| P08 Candidatos (Dra. Iara, Dr. Ravi) | só Storybook | mesma peça | `f1` (Iara cortada; Ravi não aparece) | N/A | Fora das aulas | só depois da decisão de P06 | — | 3 |
| T01 Tema radiação (átomo) | **toda** medalha de aula: trilha, abertura, conclusão, perfil, revisão | Lottie por Skottie, laço do elétron | `ill.png`, `zoom` | C | Órbitas são três anéis bege de traço constante; o núcleo, três círculos; o elétron some no azul (achado 2) | render parado do Blender; laço curto só no nó "próxima" | M | 1 |
| T02 Tema tubo | nenhuma tela hoje | Lottie | `ill.png`, `e2` | C | Cápsula com retângulo branco como brilho e trapézio azul como feixe; sobre o ouro o feixe perde contraste. O kit já tem `cabecote()` pronto e muito superior | render do Blender com `cabecote()` + ligar o tema | P | 1 |
| T03 Tema tomografia | nenhuma tela hoje | Lottie | `ill.png`, `e2` | C | Anel visto de frente e mesa como barra **na frente** do furo: não se entende que a mesa entra. Sem profundidade | render do Blender em três quartos + ligar o tema | M | 1 |
| T04 Tema ressonância | nenhuma tela hoje | Lottie | `ill.png`, `e2` | C | Caixa branca com furo e duas faixas roxas; roxo está fora da paleta. A silhueta bloqueada é um quadrado sem leitura | render do Blender (túnel longo, bobina) + ligar o tema | M | 1 |
| T05 Tema proteção | nenhuma tela hoje | Lottie, brilho diagonal | `ill.png`, `e2` | C | Avental é um trapézio com alças de bule, sem corpo, gola nem peso | render do Blender: avental pendurado no suporte, com dobra e espessura | M | 1 |
| M01 Medalha de aula, corpo (ouro, azul, bloqueada) | `JourneyMedal` em 8 arquivos | SVG: 2 círculos, lábio deslocado, 2 faixas a 12–16% | `zoom` | C | Disco chapado com sombra embaixo. O miolo não afunda, a borda não tem chanfro e o brilho são duas listras retas. A `moeda()` do kit mostra o nível esperado | render parado do Blender, corpo e tema em camadas separadas | M | 1 |
| M02 Medalha de avaliação (prata + número) | trilha, avaliação, revisão | SVG + `Text` | 40, 43, `zoom` | C | Mesmo disco; o número é texto preto pousado, sem relevo. Na revisão (85) aparece um disco cinza **vazio**, sem número | corpo prata renderizado; número em código (varia por unidade); pôr número na revisão | P | 1 |
| M03 Medalha de conquista (estrela) | `RewardScreen`, comemoração de unidade, trilha | SVG | 94, `f2` (só bloqueada) | C | É o maior prêmio da unidade e usa a menor diferença: a mesma moeda com uma estrela chapada | render próprio do Blender; laço curto uma vez ao ganhar | M | 1 |
| M04 Nó de revisão | trilha | glifo "refresh" do Material com sombra | `mom/ios.jpg` (bloqueado) | C | Ícone de recarregar numa moeda; não diz "relembrar" | ficha circular em relevo, mesmo material de M01 | P | 3 |
| M05 Estrelas | trilha, perfil e conclusão | dois desenhos diferentes: SVG de 3 tons na medalha; `MaterialIcons` chapado na conclusão | `zoom` | C | Na mesma jornada a estrela tem relevo no perfil e é chapada, com contorno cinza, na tela em que é ganha | um render de estrela (acesa/apagada); queda em código | P | 2 |
| M06 Movimento da medalha | cunhagem 0,82→1; estrela cai 12 pt, 60 ms entre elas; anel pulsa 1→1,18 em 1,6 s | Reanimated | código | B | Mola curta e contida. As estrelas começam junto com a cunhagem, então competem com ela | manter em código; estrelas entram depois de a medalha assentar | P | 2 |
| H01 Caminho pontilhado | Home | SVG tracejado, cor por estado | 03, 71, `e3` | B | É progresso, não ilustração. Alinha e muda de cor | manter | — | — |
| H02 Momento do Pixel na trilha (1,4 s) | volta da aula | Reanimated em 4 tempos | código; `mom/ios.jpg` (3 quadros/s, versão de outubro) | B | Ordem clara: trecho, Pixel, medalha, botão. A cabeça desliza em 450 ms sem inclinar | manter; se P04 mudar, inclinar no sentido do movimento | P | 3 |
| H03 Faixa de nível e cabeçalho de etapa | Home, perfil | barra em código | 71, 76 | B | Interface | manter | — | — |
| H04 Divisor de unidade bloqueada | Home | texto e cadeado | 04 | B | Interface. Também é o único lugar para apresentar o tema da unidade nova, e hoje não o faz | manter; usar o render do tema quando T01–T05 existirem | P | 3 |
| H05 Fundo das telas | 11 telas (`StarfieldBackground`) | cor lisa | todas | B | O nome diz campo de estrelas, mas é `backgroundColor`. Não há animação a avaliar | manter liso (custo de CPU já medido pelo projeto) | — | — |
| H06 Ícones do topo (raio, chama, coração) | topo de quase todas as telas | SVG em 3 tons, microinterações | 03, 71, 48 | B | Legíveis em 24 pt; 3D ali viraria borrão. A chama respira sem parar mesmo com sequência 0 | manter; parar a chama em 0 | P | 3 |
| H07 Ícones das abas | barra | SVG | 03, 76 | B | Interface | manter | — | — |
| F01 Boas-vindas | `WelcomeSlide`, primeira abertura | Pixel de 60 pt ao lado de uma frase | 01, `f3` | C | A primeira tela do app tem um boneco de 60 pt e cerca de metade da altura vazia. Depois do splash 3D de 200 pt, é uma queda visível | vídeo curto do Blender, tocado uma vez, com o Pixel escolhido. `DECISÃO DO DONO` | M | 1 |
| F02 Escolhas do primeiro uso | `src/features/onboarding` só tem serviço e tipos | sem tela desenhada | listagem de arquivos | N/A | Não há arte | — | — | — |
| C01 Conclusão da aula | `LessonSummary`, fim de toda aula | medalha + Pixel + estrelas + confete | 10, 20 | C | Medalha e Pixel lado a lado, sem chão comum nem luz comum: dois adesivos. O conjunto herda M01, M05 e P02 | composição de renders com a mesma luz e sombra de contato; entrada em código | M | 1 |
| C02 Unidade concluída | `UnitCompleteCelebration`, Home | `Modal`, medalha de estrela, 30 confetes | código | C | O momento mais raro (46 no app) tem menos que o fim de uma aula comum: sem Pixel e sem objeto da unidade | vídeo do Blender em passos, tocado uma vez | M | 1 |
| C03 Conquista | `RewardScreen` | medalha + Pixel + tabela | 94, `f2` (bloqueada) | C | Mesma colagem de C01. Aberta por link antes da hora, diz "Unidad completada" com a medalha bloqueada | herda M03 e P02; corrigir o título é trabalho de texto | P | 2 |
| C04 Confete | 4 telas | 30 a 50 `View`s caindo | 43 (um quadro), código | C | Círculos e retângulos chapados, giro só no plano, aceleração até o fim (`Easing.in`) sem resistência do ar; todos nascem do alto, sem relação com a medalha | manter em código: sair da medalha, girar em 3 eixos por escala, desacelerar. Não é caso de Blender | P | 2 |
| A01 Avaliação: entrada, reprovada, aprovada | `CheckpointScreen` | medalha prata | 40, 42, 43, 93 | C | Entrada, reprovação e aprovação mostram a **mesma** medalha prata acesa; o resultado só muda no texto e no confete | corpo de M02 com estado próprio para aprovada (selo em relevo) | P | 2 |
| R01 Revisão: fila, questão, retorno | `ReviewScreen` | lista e cartões | 85, 87, 88 | B | Interface; o defeito do disco vazio está em M02 | manter | — | — |
| R02 Revisão: fim da sessão | `ReviewScreen` | cartão de texto | 89 | B | Sóbrio e correto; sem arte | manter; no máximo o Pixel de P01 | P | 3 |
| R03 Conteúdo atualizado / revisão vazia | revisão, aula inválida | cartão de texto | 91, 95 | B | Tela de exceção, quase toda vazia | manter | — | — |
| V01 Vida perdida | `HeartLossNotice` em 3 arquivos | SVG: impacto, rachadura, drenagem | código; estado final em `f2` | B | Boa microinteração: conta o que houve em 20 pt | manter em código | — | — |
| V02 Folha sem vidas | `HeartsSheet` | cinco corações cinza chapados | 48, 51 | B | Informa. Os cinco iguais não mostram qual volta primeiro | manter; encher o próximo coração conforme o tempo, em código | P | 3 |
| S01 Assinatura | `SubscriptionScreen` | só texto e cartões de preço | 60, 61 | C | Vende "3 decorações exclusivas" sem mostrar nenhuma: são três nomes em cinza | renders parados das três decorações (D01–D03); sem animação de venda | M | 2 |
| S02 Convite | `ConversionInvite` em 2 arquivos | texto e botão | 51 | B | Discreto, como decidido | manter | — | — |
| D01 Molduras (4) | decorações, cabeçalho do perfil | `borderWidth` de 3 pt | 84, `f3`, `e3` | C | "Aurora", "Nebulosa" e "Ouro" são a mesma circunferência em outra cor. O nome promete o que o desenho não entrega | render parado do Blender: anel com material próprio | M | 2 |
| D02 Selos (4: faísca, estrela, escudo, cometa) | decorações, nome no perfil | SVG de 24 | 84b (só cometa), `e3` (faísca); os outros dois por código | C | O cometa é uma bolinha com três riscos e lê como alfinete. É um item pago | render parado a 22 pt e versão grande na vitrine | M | 2 |
| D03 Cartões (3) | decorações, topo do perfil | cor de fundo e borda de 2 pt | 84b, `e3` | C | O "Cartão Dourado", pago, é um retângulo com contorno amarelo | render parado como fundo, com área lisa sob o texto | M | 2 |
| D04 Vitrine | `DecorationsScreen` | lista com amostra de cerca de 40 pt | 84, 84b | C | A amostra não aparece aplicada ao avatar; não se vê o que se ganha | prévia grande no avatar, em código, com os renders | P | 3 |
| F03 Perfil: estante | `MedalShelf` | seis medalhas de 30 | 76, `f3` | C | Seis átomos iguais, cinco apagados: a coleção não tem o que colecionar | herda T e M01 | P | 1 |
| F04 Perfil: semana e sequência | `StreakWeek` | código | 76 | B | Interface clara | manter | — | — |
| G01 Missões | `MissionsScreen` | medalha em miniatura, glifos | 74, `e3` 02 | B | Glifos distintos por missão e estado claro em 42 pt. Se M01 mudar, o disco destoa | manter glifos; trocar só o disco pelo corpo de M01 | P | 3 |
| L01 Liga | `LeagueScreen` | texto; classificação em linhas sem emblema | 75, `f3` (sem Game Center); lista por código | C | Nenhuma divisão, troféu ou marca de posição; a palavra "Liga" não tem imagem | render parado de um troféu e três emblemas de pódio | M | 3 |
| X01 Radiografia desenhada | `XrayPanel`, em `QuizQuestion` | tórax em SVG: pulmões, coração, costelas | código | ANATOMIA | Tórax inventado por código com achado circulado, contra a regra de imagem real. Só abre em questão `image` do quiz legado, que não tem chamador na navegação (só link direto) | não refazer: remover com o quiz legado, ou usar imagem licenciada | P | 2 |
| X02 Home antiga | `HomeScreen`, com `ProgressRing` e `StatPill` | código | código | N/A | `ENABLE_LEARNING_ROAD` está ligada em `eas.json`; o aluno não chega aqui. `SpeechBubble` não tem uso | não investir | — | — |
| X03 Ajustes, créditos, licenças | 3 rotas | listas | 80, 81, 83, 86, 92 | N/A | Sem arte, corretamente | — | — | — |
| X04 Rota inexistente | expo-router | tela padrão do pacote, em inglês | 97 | C | Fundo preto, ícone cinza e "Unmatched Route" em qualquer idioma. É a tela mais fora da marca | tela própria em código com o Pixel de P01; sem vídeo | P | 3 |
| B01 Ícone e splash | loja, abertura | render 3D com fundo escuro | `marca.jpg` | B | Tem volume real. Difere da régua: azul-bebê lavado, luz frontal, sem recorte âmbar/azul. No tamanho do ícone o corpo inteiro deixa o rosto pequeno | manter até a decisão de P01; depois, refazer com o mesmo modelo e enquadrar a cabeça. `DECISÃO DO DONO` | M | 2 |
| B02 Ícones monocromático e de notificação (Android) | sistema | PNG de uma cor | `marca.jpg` | C | Recorte automático sujo: orelhas com pixels soltos, antena mordida em forma de lua, base cortada reta | silhueta vetorial limpa, à mão. Não é caso de Blender | P | 1 |
| B03 Ícone adaptável e favicon | Android, web | mesmo render | `marca.jpg` | B | Coerentes com B01 | seguem B01 | P | 3 |
| W01 Widgets iOS | tela de início | SwiftUI com `flame.fill` do sistema | código | B | Texto e símbolo do sistema; a chama difere da do app | manter | P | 3 |

`assets/images/react-logo*` e `partial-react-logo.png` são sobras do modelo do Expo, sem referência em `src/` nem em `app.json`.

## O que o padrão Blender muda, tela por tela

- **Home, abertura, conclusão, perfil, revisão, avaliação:** a medalha. É o objeto mais repetido do app, então um único conjunto (corpo em 4 materiais + temas) sobe seis telas.
- **Boas-vindas, conclusão, conquista:** o Pixel, se o dono decidir pela volta ao 3D.
- **Unidade concluída:** único lugar fora da aula em que um vídeo em passos se justifica, porque ocorre uma vez por unidade.
- **Decorações e assinatura:** renders parados, porque são itens que se escolhe ou se compra.
- **Continuam em código:** topo, abas, barras, caminho, semana, vidas, missões, transições, botões e confete.

**Como entregar no app.** O MP4 atual não tem transparência, então não serve sobre a medalha. Para peças pequenas: imagem com fundo transparente em 3×. Para o laço do nó "próxima": sequência curta de quadros dirigida pelo relógio de `useLottieFrameLoop`, que já respeita foco e "reduzir movimento". Corpo e tema em camadas separadas evitam gerar cada tema em cada estado; o bloqueado sai por silhueta, como hoje. O peso total não foi medido e deve sair da amostra.

**Uma chave antes do volume:** ligar tema a unidade. Cinco temas não cobrem 46 unidades. Unidades de anatomia (m08, m15, m18, m20, m24, m25, m28) precisam de objeto não anatômico, como marcador de lado, detector ou esquadro.

## Os 8 que eu refaria primeiro

O padrão da amostra: medalha azul "próxima" com tubo, vista a 68 pt e a 136 pt, antes de qualquer volume.

**1. M01 — corpo da medalha** (com M02). Visto na abertura de `content-manifest/rtg-2026/aulas/m01.json` (M01-01, "O trabalho do profissional de imagem") e em todas as outras. Render parado:
1. Disco com borda chanfrada e miolo realmente rebaixado, a partir da `moeda()` do kit.
2. Quatro materiais: ouro, azul, prata e grafite apagado.
3. Luz de cima à esquerda, recorte azul à direita, sombra de contato no miolo.
4. Em código: a cunhagem de hoje; pausa com a medalha assentada, depois as estrelas.

**2. T02 — tubo** (`m04.json`, M04-01 "Produzir e detectar radiação": "O filamento libera, a alta tensão acelera, o alvo produz"). Laço curto:
1. `cabecote()` em três quartos dentro do miolo, apagado.
2. Uma luz pequena acende no lado do filamento.
3. A luz corre até o alvo.
4. O feixe âmbar sai para baixo; pausa acesa, que é o quadro parado.
5. Apaga e recomeça.

**3. T03 — tomografia** (`m10.json`, M10-03 "Cadeia de aquisição da TC": "Tubo e detectores giram juntos; a mesa desloca o paciente"). Laço curto:
1. Anel em três quartos, com o furo em profundidade e a mesa vazia fora dele.
2. A mesa avança pela abertura.
3. Tubo e detectores, frente a frente, giram juntos enquanto a mesa anda (modo helicoidal).
4. Pausa com a mesa dentro; quadro parado. Sem corpo na mesa.

**4. T04 — ressonância** (`m11.json`, M11-02 "Campo, RF e componentes": "Nada gira aí dentro"). Laço curto:
1. Túnel longo em três quartos, mesa vazia. Nada gira.
2. Um brilho constante mostra o campo, que nunca apaga.
3. A bobina emite um pulso curto e uma resposta mais fraca volta para ela.
4. Pausa com o campo aceso; quadro parado.

**5. T05 — proteção** (`m04.json`, M04-05 "Justificação, otimização e monitoramento": o dosímetro "volta para o quadro quando você sai"). Render parado e laço:
1. Avental pendurado, com espessura e dobra.
2. Ao lado, o quadro com um gancho vazio.
3. O dosímetro volta ao gancho e balança uma vez.
4. Pausa com os dois no lugar; quadro parado.

**6. T01 — átomo** (`m03.json`, M03-03 "Átomos e energia": "Excitação: o elétron sobe de nível e continua no átomo"). Laço curto, só nas unidades em que átomo faz sentido:
1. Núcleo de esferas com brilho e dois níveis como aros finos.
2. O elétron, em ciano para não sumir no azul, percorre o nível de dentro.
3. Recebe energia e sobe para o de fora; pausa.
4. Volta e solta um fóton; pausa. Quadro parado com o elétron à vista.

**7. C02 — unidade concluída** (com M03; primeira ocorrência ao fechar `m01.json`, "Entrar na profissão e cuidar", 6 aulas). Vídeo tocado uma vez, 4 a 5 s, dispensável a qualquer momento:
1. Seis medalhas pequenas de ouro chegam em fila, uma por aula; pausa.
2. Elas se juntam no centro.
3. A medalha grande de estrela se forma no lugar; pausa com brilho.
4. O objeto da unidade aparece ao lado. Confete e botão continuam em código.
O número de aulas varia de 6 a 8: usar uma quantidade neutra no vídeo ou dirigir por código.

**8. P01/P02/P04 — Pixel em 3D, estreando em F01** `DECISÃO DO DONO` (fala em `m01.json`, M01-01: "Então vamos separar: o que você faz, o que você não decide e o que você leva para alguém?"). Amostra: uma pose e a cabeça, ao lado do vetor atual. Se aprovada, a boas-vindas:
1. Pixel de jaleco entra no palco escuro e assenta, com sombra de contato; pausa.
2. Acena, inclinando cabeça e tronco; pausa.
3. Abre a mão para o lado do texto; pausa, que é o quadro parado.
Três caminhos: (a) manter o vetor; (b) modelar no kit o Pixel de jaleco do ícone, e trocar também o robô da cena do circuito — **minha recomendação**, porque une as três versões e preserva o personagem que o público já conhece; (c) adotar o robô do kit sem jaleco, o que muda a marca e o ícone.

Fora da lista, por ser barato: B02 (ícone de notificação sujo) e a cor do elétron de T01, corrigível no Lottie atual se o render demorar.

## Não consegui ver

- **Movimento real no aparelho:** não subi simulador. Movimento avaliado por código, exceto o momento da trilha (vídeo de outubro a 3 quadros/s, com a tela de conclusão antiga) e três quadros do aceno.
- **Conquista e unidade concluída no estado ganho:** nenhuma captura encontrada; só a conquista bloqueada.
- **Liga com classificação:** as capturas são sem Game Center.
- **Selos Estrela e Escudo, e as outras molduras e cartões aplicados ao perfil:** só amostra ou código; vi aplicados Órbita, Faísca e um cartão.
- **Widgets:** a pasta de evidência não tem imagem.
- **`XrayPanel`, `HomeScreen` antiga e Dr. Ravi:** nenhuma captura.
- **Android:** vi a prancha de temas e uma tela antiga; o resto é iOS.
- **`radiant-app/.maestro/artifacts`:** vazio de imagens neste checkout.
- **Os sete vídeos da régua:** vi os quadros parados, não a reprodução.
