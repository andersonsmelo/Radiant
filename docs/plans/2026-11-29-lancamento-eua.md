# Lançamento do Radiant nos Estados Unidos (en-US) — plano por tasks

> **Concluído em 2026-12-19.** O app está na App Store dos Estados Unidos como
> `RadTech Daily`, versão 1.8.0, só no iOS. O estado atual está em
> [`STATUS.md`](../STATUS.md), seção "Lançamento nos EUA — no ar". Este documento
> fica como registro do plano e das decisões. A partir de 2026-12-11 o modelo de
> duas IAs executoras deu lugar ao controlador executando direto com o dono,
> uma pendência por vez; as seções 3 e 4 descrevem o modelo anterior.

> Aberto em 2026-11-29, a pedido do dono. **Plano, não estado:** o estado vivo
> continua em [`STATUS.md`](../STATUS.md). Este plano é executado por **duas IAs
> em paralelo**: o **Codex** na faixa A e o **Antigravity** na faixa B, nomeados
> pelo dono em 2026-11-29. O controlador (Claude, na conversa com o dono)
> não executa: escreve os prompts, lê os retornos e decide se a rodada seguinte
> pode sair.
>
> **Troca de executor em 2026-12-03:** o Codex parou de funcionar. A faixa A
> passa ao **Opus 5.5**, em outra conversa do Claude Code, no mesmo checkout
> principal. A faixa B segue com o Antigravity. As tasks até a EUA-A6 foram
> executadas pelo Codex.

## 1. Ponto de partida, medido em 2026-11-29

| Fato | Medição |
| --- | --- |
| Idiomas do app | Só pt-BR. Não há biblioteca nem camada de tradução: `expo-localization`, `i18next` e afins não estão no `radiant-app/package.json`; o texto da interface está escrito direto nos componentes (733 arquivos em `radiant-app/src`). |
| Conteúdo | 40 unidades em `content-manifest/rtg-2026/aulas/*.json` (m01 a m32 e oito `s-*`), cerca de 468 mil palavras contando as chaves do JSON. O gerador `scripts/content/build-rtg-batches.mjs` produz `radiant-app/src/features/student-checkpoints/batches/rtg-2026-*.ts`. |
| Lei brasileira no conteúdo | Zero ocorrência de LGPD, CNEN, ANVISA, CONTER, RDC ou Portaria nas aulas-fonte (`grep` em 2026-11-29). A base já é internacional. |
| Figuras com texto | Quatro arquivos com `<text` em `radiant-app/src` e `assets`; a contagem real de rótulos em diagramas é tarefa da EUA-A1. |
| Fluxos Maestro | 351 seletores por texto em `radiant-app/.maestro`, todos em português. |
| Preço na tela | Vem da loja já localizado (`subscription.types.ts`); `R$` fixo só aparece em histórias do Storybook. |
| Loja Apple | App só na loja brasileira, textos só em pt-BR ([`textos-loja-pt-BR.md`](../store/textos-loja-pt-BR.md)). Segundo a PR #99, ainda aberta, a 1.7.0 aguardava revisão em 2026-11-25. **Ponto de partida de 2026-11-29; em 2026-12-19 o app está também nos EUA.** |
| Google Play | Sem acesso de produção: teste fechado com 5 dos 12 testadores exigidos da conta pessoal ([`STATUS.md`](../STATUS.md)). |
| Vendedor | Pessoa física nas duas lojas. A conversão para a empresa está decidida e não feita ([ADR](../adr/ADR-2026-11-18-contas-de-loja-da-empresa.md), PR #92 aberta). |
| Documentos legais | Política de privacidade e página de suporte só em português, com base na LGPD e controlador pessoa física ([`legal/`](../legal/)). Não existem Termos de Uso. |
| Dados | Local-first, "Dados não coletados" nas duas lojas, sem analytics remoto ([contrato](../legal/CONTRATO_TELEMETRIA.md)). |

## 2. Decisões do dono

Nenhuma bloqueia a rodada 1. A recomendação do controlador vem em cada linha;
o dono confirma ou troca até a porta indicada.

| # | Decisão | Recomendação | Trava |
| --- | --- | --- | --- |
| D1 | Público e promessa nos EUA: traduzir a trilha atual ou alinhar ao exame ARRT | **Decidido em 2026-11-29:** traduzir e adaptar a terminologia, sem prometer preparo para o ARRT e sem as marcas ARRT e ASRT | EUA-B2, EUA-B4 |
| D2 | Marca: "RadiAnt" é um visualizador DICOM conhecido no mesmo setor | **Decidido em 2026-12-11: o nome nos EUA é `RadTech Daily`** (subtítulo "Radiography Study & Review"). O dono tinha escolhido `RadCadence` em 2026-12-10 e trocou depois da busca no USPTO, que achou 159 marcas vivas com "Cadence", uma delas da Epic em software. Não há advogado no projeto: a triagem de marcas é do controlador e está em `docs/store/eua/nomes-candidatos.md` | EUA-B4, EUA-A3 |
| D3 | Quem vende nos EUA: pessoa física ou empresa | **Decidido em 2026-11-29:** pessoa física agora; a conversão para a empresa fica para depois do lançamento. Formulário W-8BEN e controlador pessoa física nos documentos | EUA-B3, EUA-B10 |
| D4 | Revisão jurídica por advogado dos EUA para Política e Termos | **Decidido em 2026-12-17: sem advogado.** O dono e o controlador revisam os textos. Os termos de uso nos EUA são o contrato padrão da Apple, como no Brasil; termos próprios pediriam publicar nome, endereço e telefone e escolher foro. A política de privacidade em inglês foi conferida contra o app e ganhou o backup opcional no iCloud | Porta P3 |
| D5 | Revisão do conteúdo por tecnólogo registrado nos EUA | **Decidido em 2026-12-17: sem tecnólogo.** O conteúdo segue com a revisão cruzada de IA e as correções já aplicadas; os 23 termos divergentes recebem a forma recomendada em `docs/handoff/lancamento-eua/revisao/divergencias-entre-faixas.md`, "exam room" vira "imaging room" e o título da m09 perde "Exam Prep". Não há revisão humana especializada do inglês | Porta P2 |
| D6 | Preço em dólar do mensal e do anual | **Decidido em 2026-12-17: US$ 6.99 por mês e US$ 49.99 por ano**, o cenário mais alto da pesquisa da EUA-B4, sem contador. A retenção de imposto nos EUA para pessoa física no Brasil não foi verificada | EUA-B7 |
| D7 | Plataformas da 1ª onda | **Assumido em 2026-11-29, sem objeção do dono:** iOS primeiro, porque o Android segue sem acesso de produção | EUA-B10 |
| D8 | Unidades e convenções: SI, convencionais (rad, rem, R) ou as duas; centímetro ou polegada na distância | Seguir o que a EUA-B2 medir nas referências dos EUA e registrar no glossário | EUA-A4 |
| D9 | E-mail de contato público em inglês | **Decidido em 2026-12-17:** os EUA usam o mesmo responsável e o mesmo e-mail das páginas em português, já publicadas. Pode virar um endereço do produto depois, editando as duas páginas e a ficha | EUA-B3 |
| D10 | Número da versão do lançamento | **Decidido em 2026-12-17: 1.8.0.** A 1.7.0 foi liberada no Brasil nesse dia, antes de a 1.8.0 ser criada | EUA-A10 |
| D11 | Texas SB 2420 está exigível (suspensão da liminar pelo 5º Circuito em 2026-06-04; Suprema Corte negou o pedido em 2026-07-06): integrar a API de faixa etária da Apple? | **Decidido em 2026-12-17: integrar a API de faixa etária da Apple antes de lançar**, para cumprir a lei do Texas sem depender de parecer. É trabalho de código nativo, ainda não feito | Porta P2 |

## 3. Como as duas IAs trabalham

1. **Leia antes:** [`AGENTS.md`](../../AGENTS.md) inteiro, [`STATUS.md`](../STATUS.md) e este plano. As regras do Loop valem para as duas faixas.
2. **Um escritor por raiz.** O Loop aceita um run de escrita por projeto. A faixa A trabalha no checkout principal; a faixa B trabalha em uma worktree própria (`git worktree add ../Radiant-eua-b -b <branch> origin/main`). Diante de `PROJECT_BUSY`, pare e relate; não contorne.
3. **Uma branch e uma PR por task**, saindo da `main` atualizada: `eua/<id>-<slug>`. Push e PR liberados; **merge é do dono**. Uma task que depende de outra ainda não mesclada sai da branch dela e diz isso na PR.
4. **Arquivo compartilhado tem dono.** Só a faixa A mexe em índices gerados, baselines de contrato (`copy-style-baseline.json` e afins), `package.json`, `app.json` e `eas.json`. A faixa B entrega o arquivo-fonte e pede a regeneração no retorno.
5. **Nada para fora sem ordem do dono:** build no EAS, envio à loja, mudança no App Store Connect ou no Play Console, gasto, publicação de página, e-mail. A task prepara e para.
6. **Fato jurídico e fato de loja pedem fonte primária com data de acesso** (texto da lei, página da FTC, da Apple, do Google). Sem fonte, a afirmação entra como "não verificado".
7. **Não toque em `docs/STATUS.md` nem em `docs/FILA.md`** antes da rodada 11: a PR #99 mexe neles.

### Retorno obrigatório ao fim de cada task

A IA cria `docs/handoff/lancamento-eua/<ID>-retorno.md`, inclui o arquivo na PR
e cola o mesmo texto na resposta ao dono, que o traz ao controlador.

```markdown
# <ID> — retorno
- **Estado:** CONCLUÍDA | PARCIAL | BLOQUEADA
- **Pode prosseguir?** SIM | COM RESSALVAS | NÃO — motivo em uma frase
- **Branch e PR:** …
- **Run do Loop:** id e estado final
## Feito
## Arquivos alterados
## Documentação atualizada
## Verificação (comando e resultado, com números)
## Problemas encontrados
## Desvios do pedido e por quê
## Não feito ou não verificado
## Decisões que esperam o dono
## O que a próxima task precisa saber
```

### Como o controlador avalia

Critérios de pronto da task cumpridos com evidência; diff dentro do escopo
declarado; verificação refeita por amostra; afirmações jurídicas com fonte;
nenhuma ação externa sem ordem. O resultado é **aceita**, **devolvida** (com
prompt de correção) ou **bloqueada à espera do dono**. A tabela da seção 5 é
atualizada só pelo controlador.

## 4. Rodadas

Cada rodada tem uma task por faixa, sem arquivo em comum. Portas (P) são pontos
em que o dono decide antes de a rodada seguinte sair.

### Rodada 1 — levantar

**EUA-A1 · Inventário de localização e proposta de arquitetura.** Só leitura do
código, escrita em `docs/`. Medir: onde mora cada texto visível (componentes,
serviços, notificações, widgets em Swift, módulos nativos, `app.json`, Game
Center), quantos são, formatos de data, número e moeda, rótulos de
acessibilidade, figuras e imagens com texto, testes e fluxos Maestro que
dependem de texto, contratos de texto que vão reagir (estilo, tamanho máximo),
peso do bundle com o conteúdo em dois idiomas. Entregar
`docs/evidence/2026-11-29-lancamento-eua/a1-inventario.md` e um rascunho de ADR
com a arquitetura: idioma pelo aparelho, pt-BR como padrão, identificadores de
conteúdo e progresso iguais nos dois idiomas, menor dependência possível.
*Pronto:* todo número tem o comando que o remede; a ADR lista alternativas e o
custo de cada uma; nenhuma linha de código de produto mudou.

**EUA-B1 · Matriz de conformidade dos EUA e checagem de marca.** Entregar
`docs/legal/eua/matriz-de-conformidade.md`: uma linha por norma, com "aplica-se
ao Radiant?", fonte primária, data, ação e dono da ação. Cobrir no mínimo:

- crianças e idade: COPPA; leis estaduais de verificação de idade em loja de aplicativos (Texas, Utah, Louisiana, Califórnia) e o que Apple e Google exigem do desenvolvedor por causa delas; classificação etária nas duas lojas;
- privacidade: CCPA/CPRA e limiares, CalOPPA, demais leis estaduais abrangentes, leis de dados de saúde do consumidor (Washington MHMDA, Nevada), seção 5 da Lei da FTC; conferir se "Dados não coletados" continua verdadeiro;
- assinatura: ROSCA, situação atual da regra de opção negativa da FTC, leis estaduais de renovação automática (Califórnia em primeiro lugar), diretriz 3.1.2 da Apple e política de assinaturas do Google;
- saúde: critério da FDA para software educacional; HIPAA e o padrão de desidentificação aplicado às imagens reais do acervo (as ADRs de figuras de novembro de 2026 em `docs/adr/` registram a anonimização feita);
- publicidade e alegações: guias da FTC sobre endossos e avaliações; uso de marcas de terceiros (ARRT, ASRT);
- acessibilidade: ADA e a referência WCAG já adotada;
- propriedade intelectual: licenças das fontes, imagens, sons e fontes tipográficas valem para distribuição nos EUA? DMCA;
- marca: busca no USPTO e nas duas lojas dos EUA por "Radiant" e "RadiAnt" nas classes de software e educação;
- impostos e cadastro: formulários fiscais nas duas lojas, imposto sobre vendas recolhido pela loja, exportação e criptografia.

*Pronto:* cada linha tem fonte e data ou está marcada "não verificado"; há uma
lista curta do que exige advogado; a matriz diz o que muda no app, nos
documentos e nas lojas. **Não é parecer jurídico** e o documento diz isso.

**Porta P1:** o dono lê a matriz e a ADR, e fecha D1, D2, D3 e D7.

### Rodada 2 — fundação

**EUA-A2 · Camada de idiomas e piloto.** Implementar a arquitetura aceita na P1
e converter duas áreas completas (primeiro uso e assinatura) com pt-BR e en-US.
Teste automático que reprova chave faltando em qualquer idioma. Textos nativos:
permissão de notificação, nome de canal, `CFBundleLocalizations`.
*Pronto:* o app em pt-BR fica idêntico (testes existentes verdes); em en-US as
duas áreas aparecem em inglês; `loop validate` verde.

**EUA-B2 · Glossário e guia de estilo en-US.** `docs/content/eua/glossario-pt-en.md`
(termo, tradução, fonte dos EUA, observação) cobrindo posicionamento, física,
proteção radiológica, equipamento e anatomia usados nas 40 unidades; guia de
estilo: ortografia americana, separador decimal, unidades (D8), nomes de
incidências, voz do Pixel e do elenco em inglês a partir de
`radiant-app/docs/CHARACTER_COPY_VOICE.md`, o que não se traduz.
*Pronto:* todo termo técnico recorrente das aulas está no glossário (medido por
script de frequência); divergências entre referências estão registradas, não
escondidas.

### Rodada 3 — interface e documentos

**EUA-A3 · Toda a interface em dois idiomas.** Extrair o restante dos textos,
traduzir com o glossário, rótulos de acessibilidade, notificações locais,
widgets do iOS, placar do Game Center. Fluxos Maestro passam a usar `testID`.
*Pronto:* varredura automática sem texto visível fora do dicionário; contratos
de texto verdes nos dois idiomas; fluxos Maestro verdes em pt-BR.

**EUA-B3 · Documentos legais em inglês.** Política de privacidade en-US, Termos
de Uso (ou decisão documentada pelo EULA padrão da Apple), página de suporte,
texto de divulgação da assinatura para a tela de planos, aviso educacional
("não é orientação médica"). Atualizar o pt-BR onde a matriz mandar.
Rotas novas em `radiant-app/src/config/legal.ts` ficam descritas para a faixa A.
*Pronto:* cada cláusula aponta para a linha da matriz que a exige; pendências
para o advogado estão listadas; nada publicado.

**Porta P3 (corre em paralelo):** revisão jurídica (D4) dos textos da EUA-B3.

### Rodada 4 — conteúdo: canal e amostra

**EUA-A4 · Conteúdo por idioma e piloto da m01.** Estender esquema, gerador,
validadores e seleção em tempo de execução para aulas por idioma, com os mesmos
identificadores. Traduzir a m01 inteira pelo glossário e levá-la até o
simulador. Medir o peso do bundle. Leva também a interface do fluxo de aula
que a EUA-A3 deixou e os nomes das 40 unidades.
*Pronto:* validadores de conteúdo verdes nos dois idiomas; progresso feito em
um idioma aparece no outro; capturas da m01 em inglês na evidência.

**EUA-B4 · Textos de loja en-US.** `docs/store/textos-loja-en-US.md`: nome,
subtítulo, palavras-chave, descrição, texto promocional, novidades, nomes e
descrições das assinaturas e do grupo, placar, notas ao revisor, ficha do Play
(título, descrição curta e longa). Pesquisa de concorrentes e de preço nos EUA
para a D6. Cada alegação conferida contra a matriz.
*Pronto:* limites de caracteres conferidos por script; nenhuma marca de
terceiro; tabela de preços dos concorrentes com fonte.

**Porta P2:** o dono (e o revisor da D5) aprova a m01 em inglês antes do
volume. Fecha D5, D6 e D8.

**Porta P2 liberada pelo dono em 2026-11-30:** a tradução em volume começa
com o glossário atual, antes da revisão do tecnólogo dos EUA; as correções
dele entram por varredura de termos na rodada 8, com risco de retrabalho
aceito. D8 fica na convenção provisória (SI, distância como `40 in (100 cm)`,
ponto decimal). D5 segue aberta até o tecnólogo responder; D6 espera o
contador; o nome (D2) não trava a tradução.

### Rodadas 5 a 7 — tradução em volume

Um arquivo-fonte por unidade, então as faixas não se cruzam. Cada unidade
passa por: tradução pelo glossário, validadores, conferência de que nenhum
identificador mudou, lista de dúvidas terminológicas.

| Rodada | Faixa A | Faixa B |
| --- | --- | --- |
| 5 | **EUA-A5** · m02 a m09 | **EUA-B5** · m17 a m24 |
| 6 | **EUA-A6** · m10 a m16 | **EUA-B6** · m25 a m32 |
| 7 | **EUA-A7** · `s-ir`, `s-md`, `s-mn`, `s-od` e todo texto dentro de figura | **EUA-B7a** · `s-rm`, `s-rt`, `s-tc`, `s-us` e créditos e licenças das imagens em inglês |

*Pronto, por lote:* 100% das unidades do lote com os validadores verdes;
contagem de itens igual à do português; glossário atualizado com o que surgiu.

### Rodada 8 — revisão cruzada

**EUA-A8r** revisa as unidades traduzidas pela faixa B e **EUA-B8r** revisa as
da faixa A, sem editar: relatório por unidade com erro de fato, termo fora do
glossário, inglês não americano, item que mudou de resposta. Quem traduziu
corrige na rodada seguinte, antes da própria task.

### Rodada 9 — qualidade e vitrine

**EUA-A9 · QA do app em inglês.** Simulador com o aparelho em inglês dos EUA:
fluxos Maestro, VoiceOver, texto cortado, chave faltando, datas e números,
tela de planos com preço em dólar em sandbox, troca de idioma com progresso.
*Pronto:* relatório com captura por tela e lista de defeitos por gravidade.

**EUA-B9 · Capturas e recursos de loja em inglês.** Capturas nos tamanhos
exigidos, a partir do build da EUA-A9, seguindo
[`ASSETS_DE_LOJA.md`](../store/ASSETS_DE_LOJA.md); imagem de destaque do Play.

### Rodada 10 — versão e consoles (cada passo externo pede ordem do dono)

**EUA-A10 · Versão candidata.** Número da versão (D10), notas, build de
produção e TestFlight **só com ordem do dono**; roteiro de teste no aparelho.

**EUA-B10 · Roteiro dos consoles.** Passo a passo, pronto para executar com
ordem: localização en-US no App Store Connect, disponibilidade nos EUA, preço
em dólar, localização das assinaturas e do placar, URL de privacidade e de
suporte em inglês, classificação etária; no Play, ficha en-US, país, preço,
formulários. Atualiza [`DATA_SAFETY_E_CLASSIFICACAO.md`](../store/DATA_SAFETY_E_CLASSIFICACAO.md).

### Rodada 11 — porta de lançamento

**EUA-A11 · Lista final de lançamento** (cada item com evidência) e plano de
reversão. **EUA-B11 · Documentação final:** `STATUS.md`, `FILA.md`, roadmap,
ADR do lançamento e roteiro de acompanhamento das duas primeiras semanas
(avaliações, reembolsos, falhas, suporte em inglês).

**Porta P4:** o dono manda lançar.

## 5. Quadro das tasks (só o controlador edita)

| Task | Faixa | Depende de | Estado |
| --- | --- | --- | --- |
| EUA-A1 | A | — | **aceita** em 2026-11-29 (PR #101); ADR de idiomas aprovada pelo dono |
| EUA-B1 | B | — | **aceita com ressalvas** em 2026-11-29 (PR #102); adendo na EUA-B2 |
| EUA-A2 | A | A1, P1 | **aceita com ressalvas** em 2026-11-29 (PR #103, rascunho); copy pt-BR da tela de planos espera o dono |
| EUA-B2 | B | P1 (D1) | **aceita com ressalvas** em 2026-11-29 (PR #104); adendo na EUA-B3 |
| EUA-A3 | A | A2, B2 | **aceita como parcial** em 2026-11-29 (PR #106, rascunho); o saldo de textos segue na EUA-A4 e na EUA-A9 |
| EUA-B3 | B | B1, D3, D9 | **aceita com ressalvas** em 2026-11-29 (PR #105); rascunhos esperam o advogado (P3) e as mudanças em pt-BR esperam o dono |
| EUA-A4 | A | A3, B3 | **aceita como parcial** em 2026-11-29 (PR #108, rascunho); faltam só as capturas da m01 em inglês, por disco cheio |
| EUA-A4b | A | A4 | **aceita como parcial** em 2026-11-30 (PR 108, commit `08fbbdf4`): seis capturas, dois fluxos pt-BR ao vivo, troca de idioma com progresso preservado e caderno `m01-lado-a-lado.md` (6 aulas, 630 linhas); o resultado em inglês ainda mostra uma frase em português |
| EUA-A4c | A | A4b | **aceita** em 2026-11-30 (PR 108, commit `12348f3e`): 12 frases do resumo no catálogo nos dois idiomas, guarda ampliada (saldo 141 → 173 em 104 arquivos), captura do resultado toda em inglês; a tela de revisão vazia é igual nos dois idiomas |
| EUA-B4 | B | B1, B3 | **aceita com ressalvas** em 2026-11-29 (PR #107); preço (D6) e nome (D2) esperam o dono |
| EUA-B4b | B | B3, B4 | **aceita** em 2026-11-30 (PR 109, commit `15d2e16d`): quatro pacotes em inglês para advogado, advogado de marcas, contador e tecnólogo, quatro versões limpas dos documentos legais e guia do dono; nada enviado |
| EUA-A5 | A | A4c, P2 | **aceita** em 2026-11-30 (PR 110, rascunho, `dc7eedf2`): m02 a m09 em inglês, 48 aulas, estrutura igual à do português nas 8 unidades; lista de 48 linhas de termos para o glossário |
| EUA-B5 | B | A4c, B3, P2 | **aceita com ressalva** em 2026-11-30 (PR 111, `94e82338`): m17 a m24 em inglês, glossário com D8 e 116 termos novos; regenerou `locales/en-US/` fora do limite do prompt, dizendo ter ordem do dono, que o controlador não viu |
| EUA-A6 | A | A5, B5 | **aceita** em 2026-12-03 (PR 112, rascunho, `36f688ab`): PR 111 juntada, m10 a m16 em inglês, 24 unidades no catálogo; `loop validate` 15/15 e run fechado pelo Opus 5.5 na EUA-A6b |
| EUA-A6b | A | A6 | **aceita** em 2026-12-03: run `run-1796086939480-25bbb62d` fechado; o primeiro ciclo caiu por `node_modules` ausente, o segundo passou |
| EUA-B6 | B | B5 | **aceita com ressalva** em 2026-12-03 (PR 113, `150b0b56`): m25 a m32 em inglês com os lotes, glossário com as 48 linhas da EUA-A5 e 38 novas, 11 divergências entre faixas listadas; 12 textos alternativos de imagem saem em português em m28 e m29 |
| EUA-A7 | A | A6, B6 | **aceita** em 2026-12-03 (PR 114, rascunho, `3b5af28b`): PR 113 juntada, `s-ir`, `s-md`, `s-mn`, `s-od` em inglês (36 unidades no catálogo), texto alternativo das 22 imagens e descrição dos 89 diagramas em inglês; saldo da guarda 173 → 83 em 14 arquivos |
| EUA-B7a | B | B6 | **aceita** em 2026-12-03 (PR 115, aberta pelo controlador, `8c2fee83`): `s-rm`, `s-rt`, `s-tc`, `s-us` em inglês, notas de autoria dos créditos em inglês, glossário com os termos da EUA-A6 e das 4 unidades; mais 11 divergências entre faixas |
| EUA-A8 | A | A7, B7a | **aceita** em 2026-12-04 (PR 116, rascunho, `8d4dc06f`): 40 unidades no catálogo em inglês, zero português nos 40 lotes, prazo dos dois gates em 300 s, tabela de títulos (9 títulos e 18 resumos diferem entre mapa e aula) e revisão da faixa B com 96 defeitos, nenhum de gabarito |
| EUA-B8r | B | A7 | **aceita com ressalva** em 2026-12-04 (PR 117, aberta pelo controlador, `435eb055`): revisão da faixa A com 239 achados e tabela das 23 divergências em inglês; dos dez mais graves, o controlador confirmou sete na fonte e recusou dois |
| EUA-A9c | A | A8, B8r | **aceita com ressalva** em 2026-12-04 (PR 118, rascunho): 233 achados com destino (164 aplicados, 55 com outra redação, 14 recusados), os sete erros graves corrigidos e conferidos na fonte, m02 e m03 relidas (78 correções além da lista), 91 pronomes neutralizados; as redações finais não tiveram segunda leitura |
| EUA-B9c | B | A8 | **aceita** em 2026-12-04 (PR 119, rascunho, aberta pelo controlador): 96 achados com destino (81 aplicados, 14 com outra redação, 1 recusado) e 6 textos alternativos de imagem corrigidos |
| EUA-A9 | A | A9c, B9c | **aceita com ressalvas** em 2026-12-04 (PR 121, rascunho): correções juntadas, mapa igual à aula nas 40 unidades com guarda no gerador, saldo de textos da interface em zero, QA no simulador com 147 telas em inglês sem português; a tela de planos não mostra produto nem preço, e a liga só foi vista sem Game Center |
| EUA-B10 | B | B4, B4b | **aceita** em 2026-12-04 (PR 120, rascunho): ficha de loja conferida contra o código (23 afirmações, 2 corrigidas), roteiros do App Store Connect (13 passos, 10 bloqueados por decisão) e do Play Console, seção dos EUA em dados e classificação |
| EUA-A10p | A | A9 | **aceita como parcial** em 2026-12-10 (PR 122, rascunho, entregue em 2026-12-05): acabamento do inglês com guarda de grafia, cinco telas restantes percorridas, idioma pelo aparelho medido, arquivo StoreKit de teste dos EUA e seis capturas de loja em `docs/store/assets/en-US/`; falta a tela de planos com preço em dólar, que pede build Debug atual aberto pelo Xcode à mão |
| EUA-B11p | B | B10 | **aceita** em 2026-12-10 (PR 123, rascunho, aberta pelo controlador; entregue em 2026-12-05): lista final de lançamento com a ordem de merge das PRs, plano de reversão em cinco camadas, guia de publicação das páginas legais, dez respostas de suporte e acompanhamento de duas semanas |
| Merge | controlador | ordem do dono | **feito em 2026-12-10**: PRs 100 a 123 mescladas, a 100 na `main` em `594cb9b0` com a verificação automática verde antes e depois |
| EUA-A11n | A | D2 | **aceita** em 2026-12-11 (PR 125, rascunho): o app em inglês se chama RadCadence e a assinatura RadCadence Unlimited, com guarda que reprova "Radiant" em texto en-US; português segue Radiant; aparelho sem português nem inglês abre em inglês, com a ADR atualizada; capturas em en-US, pt-BR e es-MX |
| EUA-B11n | B | D2 | **aceita** em 2026-12-11 (PR 126, rascunho, aberta pelo controlador): RadCadence na ficha de loja, nos documentos legais, nos roteiros e nos pacotes; palavras-chave ajustadas; pacote do advogado de marcas pede a busca de RadCadence com RadCues e IsoTrail de reserva; caminhos das páginas legais definidos |
| Nome | controlador | D2 | **feito em 2026-12-11**: `RadTech Daily` no app em inglês e nos documentos, no lugar de `RadCadence`; a partir daqui o dono e o controlador tratam as pendências uma por vez, sem profissionais externos |
| Textos legais | controlador | D4 | **feito em 2026-12-17**: termos padrão da Apple, política em inglês com o backup no iCloud, guia de publicação com duas páginas em vez de três |
| Faixa etária | controlador | D11 | **código feito em 2026-12-17**: módulo `radiant-agerange` pede a faixa etária à Apple quando a regra vale para o usuário (iOS 26.2), sem gravar nem enviar; cláusula na seção 7 da política. **Não compilado dentro do app nem visto em aparelho.** Falta o dono ligar a permissão Declared Age Range no identificador do app. A imagem do build iOS subiu do Xcode 26.0 para o 26.2 em 2026-12-17, porque a checagem de elegibilidade só existe no SDK 26.2; nenhum build foi feito nela. Ficam de fora, por não haver servidor: o aviso de revogação de consentimento e a API de mudança significativa |
| Política em português | dono | — | **a decidir**: a política publicada em pt-BR também não descreve o backup opcional no iCloud |
| Termos e preço | controlador | D5, D6 | **feito em 2026-12-17**: 23 termos uniformizados nas 40 unidades (cerca de 240 textos), "exam room" trocado por "imaging room", título da m09 sem "Exam Prep" e preço dos EUA no arquivo de teste |
| Páginas em inglês | controlador | D4, D9 | **publicadas em 2026-12-17**, com ordem do dono: política de privacidade e suporte respondem 200 e os links do app em inglês apontam para elas |
| Console en-US | controlador | D2, D6, D10 | **lançado em 2026-12-19**, com ordem do dono a cada passo: 1.8.0 aprovada pela Apple em 2026-12-18, liberada em 2026-12-19 e conferida na loja pública do Brasil; app aberto nos Estados Unidos no mesmo dia, em processamento na Apple. **Falta conferir:** a ficha pública americana e o preço em dólar na tela de planos ([estado](../STATUS.md)) |
| Rodadas 10 e 11 (versão, consoles, lançamento) | controlador | D2, D4, D5, D6, D9, D10, D11 | **concluídas em 2026-12-19** pelo controlador com o dono, sem as duas faixas: ver a linha "Console en-US" |
| EUA-A8r, EUA-B8r | A e B | rodadas 5 a 7 | linha antiga do quadro; as revisões cruzadas saíram como EUA-A8 e EUA-B8r, acima |
| EUA-A9, EUA-B9 | A e B | rodada 8, A3 | linha antiga do quadro; ver EUA-A9 e EUA-B9c, acima |
| EUA-A10, EUA-B10 | A e B | rodada 9, P3, D3, D6, D10 | linha antiga do quadro; ver EUA-A10p e EUA-B10, acima |
| EUA-A11, EUA-B11 | A e B | rodada 10 | linha antiga do quadro; ver EUA-A11n e EUA-B11n, acima |

### Achados da rodada 1 e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| A tela de planos cita só vidas ilimitadas; a assinatura também libera três decorações | EUA-B1 | EUA-A2 |
| A fonte Sora (SIL OFL 1.1) pede aviso de copyright e texto da licença no app | EUA-B1 | EUA-A3 |
| Contrato de telemetria sem Game Center nem convites; política cita trilhas antigas | EUA-B1 | EUA-B3 |
| Oito imagens têm inscrição dentro do pixel | EUA-A1 | EUA-A7 |
| O Maestro tem 3.023 seletores por texto, não 351 | EUA-A1 | EUA-A3 |
| Identificadores derivados de posição e `contentVersion` na troca de idioma | EUA-A1 | EUA-A4 |
| A linha do Texas na matriz cita a página do projeto de lei, não a decisão judicial | controlador | EUA-B2 (adendo) |
| Retenção de imposto nos EUA sem tratado Brasil–EUA: alíquota não verificada | EUA-B1 | contador, antes da D6 |

### Achados da rodada 2 e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| O inglês provisório da EUA-A2 diz "lives"; o glossário manda "Hearts" | controlador | EUA-A3 |
| O Hermes do iOS pode não ter `Intl.PluralRules`; plural precisa de reserva | EUA-A2 | EUA-A3 |
| Componente não pode importar módulo nativo de idioma (quebra suítes); leitura fica na raiz | EUA-A2 | EUA-A3 |
| O nome provisório "Radiant" está em três textos de `native/en-US.json` e na chave `appName` | controlador | troca quando a D2 fechar |
| `CHARACTER_COPY_VOICE.md` ainda cita "Lux" e "Olá, doutor(a)." | EUA-B2 | EUA-A3 |
| A cobertura "218 de 218" do glossário mede uma lista escolhida pelo autor, não o corpus | controlador | EUA-B3 (adendo) |
| `resultCount: 0` da App Store não se repete (refiz três nomes: 2, 1 e 5 resultados, nenhum título igual) | controlador | EUA-B3 (adendo) |
| Compilação local do iOS pediu `IPHONEOS_DEPLOYMENT_TARGET=17.0` por causa de Pods | EUA-A2 | EUA-A10 |

### Achados da rodada 3 e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| Sobram 965 ocorrências candidatas de texto em 165 arquivos, congeladas em `copyBoundaryPending.json` | EUA-A3 | fluxo de aula (aula, quiz, checkpoint, Home, recompensas, progresso) na EUA-A4; rótulos do currículo no canal de conteúdo da EUA-A4; o resto na EUA-A9 |
| Console de desenvolvimento, rotas de desenvolvimento, prévia editorial e telemetria entram na contagem sem serem texto de usuário | controlador | EUA-A4 classifica: o que não chega ao usuário vira exceção com motivo na guarda |
| Migrar 2.680 seletores do Maestro para `testID` não é necessário: os fluxos em pt-BR seguem por texto com o idioma fixado, e o inglês usa roteiros por ID | controlador | decisão do controlador em 2026-11-29; a EUA-A4 fixa o idioma nos fluxos |
| Títulos do currículo aparecem em pt-BR ao lado de controles em inglês | EUA-A3 | EUA-A4 |
| Aula, sessão de revisão ativa, placar autenticado e widget instalado sem prova nativa em inglês | EUA-A3 | EUA-A4 (aula) e EUA-A9 (os demais) |
| Texto novo em pt-BR na tela de licença ("Licenças de código aberto e fontes", "Fonte Sora", "A licença original está em inglês.") | EUA-A3 | dono |
| Os rascunhos legais trazem anotações "(Matriz: …)" no corpo; a versão publicada sai sem elas | controlador | EUA-B10 |
| A classificação "técnico ou não" das 300 palavras do corpus é julgamento do executor (121 técnicas) | controlador | revisão cruzada da rodada 8 |
| Termos próprios recomendados no lugar do EULA padrão da Apple; lei aplicável e foro ficam para o advogado | EUA-B3 | P3 (D4) |
| Textos do placar em inglês para cadastro no App Store Connect | EUA-A3 | EUA-B4 |

### Achados da rodada 4 e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| A ficha en-US afirma 40 unidades e 253 aulas; só vale depois da tradução completa | EUA-B4 | EUA-B10 |
| `textos-loja-pt-BR.md` ainda diz 24 unidades e 157 aulas | EUA-B4 | EUA-B11 |
| "Exam room" na ficha pode ser lido como prova, num app que não promete preparo para exame | controlador | tecnólogo dos EUA (D5), no pacote da EUA-B4b |
| Concorrentes cobram de US$ 8,99 a US$ 49,99 por mês; a recomendação é US$ 4,99 e US$ 39,99 por ano | EUA-B4 | dono (D6), depois do contador |
| Período grátis de sete concorrentes não aparece na página da loja | EUA-B4 | não verificado |
| O disco do Mac chegou a 171 MiB livres e derrubou o Maestro; em seguida havia 7,1 GiB | EUA-A4 | dono libera espaço; EUA-A4b confere antes de subir o simulador |
| Cada unidade traduzida acrescenta de 85 a 95 KiB ao bundle; as 39 restantes somam cerca de 3,5 MiB | EUA-A4 | aceito; reavaliar na EUA-A10 |
| Sobram 141 textos alcançáveis em produção, 90 deles descrições de diagramas | EUA-A4 | EUA-A7 (diagramas) e EUA-A9 (o resto) |
| A faixa B entrega só o JSON traduzido; quem regenera `locales/en-US/` é a faixa A | EUA-A4 | regra das rodadas 5 a 7 |
| Seis dúvidas de termo da m01 (exam order, radiology report, medical record, companion e outras) | EUA-A4 | glossário, na EUA-B5, e tecnólogo (D5) |
| As 12 frases de `lessonSummaryPhrases.ts` aparecem em português no resultado em inglês e não estavam no saldo da guarda: ela não enxerga constantes de texto fora de JSX | EUA-A4b | EUA-A4c corrige as frases e a guarda; o saldo de 141 pode subir |
| Com a m01-01 recém-concluída, `/review` mostra "Content Updated… Explore the new Study Path", texto de catálogo trocado, e não um estado vazio de revisão | controlador, na captura | EUA-A4c confere se o pt-BR faz o mesmo; se for só no inglês, é defeito do canal por idioma |
| Nove frases da m01 que o próprio Codex considera literais, com alternativa | EUA-A4b | porta P2: dono e tecnólogo decidem no caderno; nada aplicado |
| `loop validate` estourou o teto de 180 s em `app-quality` e `app-test` com as duas IAs na mesma máquina (EUA-A4b e EUA-B4b) | as duas | não validar em paralelo; o teto de 300 s da PR 92 resolve após o merge |
| A guarda ampliada achou 32 textos novos: 20 falas do Pixel em `pixelPhrases.ts` e 12 incentivos em `encouragement.ts` | EUA-A4c | EUA-A9 |
| Depois da primeira aula, `/review` mostra o aviso "Conteúdo atualizado" em vez de "nada para revisar hoje", em pt-BR e en-US | EUA-A4c | comportamento anterior ao lançamento nos EUA; dono decide se vira item da fila |
| O disco caiu a 2,0 GiB no meio da EUA-A4c e o Codex limpou o cache do npm para seguir (122 GiB depois) | EUA-A4c | cache se refaz sozinho; os prompts voltam a proibir limpeza fora de pastas próprias sem ordem do dono |
| O pacote do tecnólogo tem o lugar da m01 marcado, mas o caderno está em outra branch (PR 108) | EUA-B4b | dono anexa `m01-lado-a-lado.md` ao e-mail; nada a mesclar |
| A ficha de loja e o pacote do advogado dizem 40 unidades; só vale com a tradução completa | EUA-B4b | conferir na EUA-B9 |

### Achados da rodada 5 e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| `RtgCatalog.test.ts` reprova qualquer branch com JSON em `aulas/en-US/` sem o lote gerado; a regra "faixa B entrega só o JSON" não fecha o `loop validate` | EUA-B5 | regra nova: cada faixa regenera os próprios lotes; a faixa A recompõe `locales/en-US/index.ts` ao juntar |
| As PRs 110 e 111 conflitam só em `locales/en-US/index.ts` (conferido com `git merge-tree`) | controlador | EUA-A6 junta as duas e roda o gerador |
| Campos internos (`licenseNote`, `competency`, `diagramIdeas`, título de fonte) ficaram em português na faixa A e foram traduzidos na B; nenhum chega ao app (0 ocorrências no lote gerado) | controlador | aceito; rodada 8 não precisa uniformizar |
| A busca por acentos nos arquivos da faixa A dá zero porque o português restante está em escapes `\u00..`; a busca não prova ausência de português | controlador | daqui em diante a conferência é sobre o lote gerado, que é o que o aluno vê |
| 48 linhas de termos da EUA-A5 fora do glossário (anatomia, física, contraste) | EUA-A5 | EUA-B6 leva ao glossário |
| Na m02-02 os exemplos de marcador D/E viraram R/L em dois formatos; adaptação, não tradução | EUA-A5 | tecnólogo (D5), na rodada 8 |
| 8 unidades acrescentam 460 KiB ao bytecode (180 KiB comprimido), cerca de 57 KiB por unidade | EUA-A5 | abaixo da estimativa da EUA-A4; reavaliar na EUA-A10 |
| O `app-quality` passou a 6 s do teto de 180 s com a máquina quase livre | EUA-B5 | merge da PR 92 (teto de 300 s) deixa de ser opcional |
| O disco caiu de 41 para 15 GiB durante a EUA-A6 (duas exportações de bundle e duas IAs); em 2026-12-03 havia 89 GiB | EUA-A6 | medir o bundle uma vez por rodada e apagar a saída da exportação, que é pasta do próprio executor |
| 53 linhas de termos da EUA-A6 fora do glossário (TC, RM, mamografia, medicina nuclear, biologia celular, precauções) | EUA-A6 | glossário, na EUA-B7a |
| 7 unidades acrescentam 412 KiB ao bytecode (155 KiB comprimido) | EUA-A6 | reavaliar na EUA-A10 |
| `node_modules` sumiu do checkout principal e da worktree da faixa B (reinício do host em 2026-12-01); seis validadores reprovam em menos de 0,2 s e gastam um ciclo | EUA-A6b | todo prompt manda conferir as duas pastas antes do `loop validate`; na worktree, `cp -cR` a partir do checkout principal com o lockfile igual |
| O texto alternativo das imagens vem de `imagens.json`, que só tem português: 12 ocorrências em m28 e m29, lidas pelo leitor de tela | EUA-B6 | EUA-A7 |
| 11 divergências de termo entre as faixas (breathing cue ou instructions, imaging plate ou CR phosphor plate, anatomic ou anatomical e outras) | EUA-B6 | tecnólogo (D5) e rodada 8; ninguém uniformiza antes |
| O lint reprova `ASRT` até em nome de editora de fonte; a m26 em inglês cita só "Image Wisely" | EUA-B6 | aceito |

### Achados fora de rodada

Origem: e-mail do Google Play ao dono, de 2026-11-26, lido pelo controlador em
2026-12-02. O texto das leis e a documentação da API 0.0.5 **não foram
verificados**; o que está abaixo é o que o e-mail afirma.

| Achado | Origem | Destino |
| --- | --- | --- |
| A matriz de conformidade não tem linha para a Alabama HB 161, que o Google Play lista entre as leis de idade em loja; o e-mail não dá data | e-mail do Google Play | EUA-B7a acrescenta a linha à matriz, com fonte primária e data |
| A matriz cobre só os EUA, e o Radiant para Android já está publicado no Brasil: a partir de janeiro de 2027 o Google Play compartilha indicadores de idade pela API Play Age Signals para todos os usuários no Brasil (ECA Digital). Não depende do lançamento nos EUA | e-mail do Google Play | EUA-B7a acrescenta a linha: o Radiant (13+, estudantes e profissionais de radiologia) entra no alcance da lei? Se entrar, o que deve fazer com o sinal? A resposta vai ao advogado (D4), junto com a D11 |
| A linha do Google Play na matriz cita a API para Texas, Utah, Louisiana e Califórnia; a versão 0.0.5 vale no mundo todo e traz um método que diz se o compartilhamento obrigatório se aplica ao usuário. O app não usa a API (0 ocorrências no código) e o Google não exige o uso | e-mail do Google Play | EUA-B7a atualiza a linha; sem mudança na 1ª onda, que é só iOS (D7) |

### Achados da rodada 7 e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| `app-quality` e `app-test` passaram a 4 s e 6 s do prazo de 180 s com a máquina livre; na faixa B o `app-quality` estourou uma vez | EUA-A7, EUA-B7a | dono autorizou em 2026-12-03 subir os dois para 300 s na pilha dos EUA; EUA-A8 aplica |
| Eram 14 textos alternativos em português, não 12: a m08 tinha 2 | EUA-A7 | resolvido na EUA-A7 |
| Descrição dos diagramas: o português ficou no `alt` de cada figura gerada e a guarda deixou de contar `ui/diagrams/specs/`; o inglês está em `diagramCopy.ts`, com teste que exige uma entrada por diagrama | EUA-A7 | aceito pelo controlador: mexer em 89 arquivos gerados para mover o português não compra nada |
| Há dois textos em inglês por imagem: o resumo da tela de créditos (`creditsMetadata.ts`) e a tradução inteira das aulas (`rtgImageAlt.ts`) | EUA-A7 | EUA-A9 decide se unifica |
| Título da unidade difere entre o mapa da trilha (`unidades-en-US.json`) e a aula, por exemplo "Nuclear Medicine Deep Dive" e "Nuclear Medicine in Depth" | EUA-A7 | EUA-A8 lista todos; correção na rodada seguinte |
| 23 divergências de termo entre as faixas (11 da EUA-B6, 11 da EUA-B7a e `manikin` ou `mannequin`) | EUA-B6, EUA-B7a, EUA-A7 | EUA-B8r monta a tabela única; tecnólogo (D5) decide |
| Três figuras têm duas URLs unidas por " e " em `sourcePage`; o link "ver origem" abre um endereço inválido, também em português | EUA-B7a | defeito anterior ao lançamento nos EUA; EUA-A9 |
| O `gh` do Antigravity falhou por certificado TLS e a PR não foi aberta | EUA-B7a | controlador abriu a PR 115; se repetir, o executor relata e o controlador abre |
| Nenhuma figura tem palavra em português desenhada; a busca não enxerga letra convertida em contorno | EUA-A7 | conferência visual na EUA-A9, no simulador |

### Achados da rodada 8 e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| Sete erros graves confirmados na fonte na faixa A: gabarito `Nervous tissue` numa pergunta sobre sistema (m15-04), "four times more breaths" para espiras (m03-05), "comes from alignment" (m06-02), "over the same area" (m03-02), feedback trocado (m15-04), "before changing the record" (m06-06), "in charge" para sala de comando (s-ir-05) | EUA-B8r, conferido pelo controlador | EUA-A9c |
| Dois dos dez mais graves não procedem: "falls with the inverse square of the distance" é a forma corrente em inglês (m04-06), e a pista da s-od-03 entrega os prefixos também no português | controlador | os prompts de correção mandam conferir cada achado contra o português e recusar com motivo |
| m02 e m03 concentram 52 achados e são as unidades que o Codex rascunhou com o tradutor do macOS | EUA-A5, EUA-B8r | EUA-A9c relê as duas por inteiro |
| Faixa B: metatarsais chamados de `midfoot` em 6 campos da m24, "snug" para faixa folgada (m27-02), "woven" entrega a resposta (m23-02) | EUA-A8 | EUA-B9c |
| Três textos alternativos de imagem entregam a resposta ao leitor de tela em m28 e m29; o português do cadastro tem o mesmo defeito | EUA-B8r | inglês na EUA-B9c; português vira item da fila do dono |
| 9 títulos e 18 resumos de unidade diferem entre `unidades-en-US.json` e a aula | EUA-A8 | cada faixa alinha as suas ao mapa na correção |
| Aspas simples e gênero herdado do português ("she" depois de enunciado neutro) recorrem na faixa A | EUA-B8r | EUA-A9c |

### Achados da rodada de correções e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| O mapa da trilha (`unidades-en-US.json`) tem texto pior que o da aula em 10 unidades: 6 da faixa A (resumos de m01, m02, m15, m16, s-mn e título de m13) e 4 resumos da faixa B (m22, m26, m27, m28) | EUA-A9c, EUA-B9c | controlador decide: a aula corrigida vence; EUA-A9 copia para o mapa |
| Na m01 o corretor trocou por `they` pacientes de cenário de gestação e de mamografia, onde o sexo faz parte do caso | EUA-A9c | controlador decide: voltar ao pronome nesses cenários; EUA-A9 |
| `m13-06`: um feedback ainda diz "the person in charge" e o enunciado diz "radiation safety officer" | EUA-A9c | EUA-A9 |
| O português tem defeito próprio em 5 lugares: 3 textos alternativos que entregam a resposta (m28-05, m29-05, m29-06), o distrator "irreversível" da m22-05 e a pista da m23-02 que aponta o passo errado | EUA-B9c | fora do lançamento nos EUA; item para a fila do dono |
| As redações finais das correções são de modelo, sem segunda leitura, e só m02 e m03 foram relidas por inteiro | EUA-A9c | tecnólogo (D5) continua sendo a única revisão humana prevista |
| Sugestões do revisor estouraram o teto de caracteres ou a regra de 1,2× do verificador em cerca de 20 itens | EUA-A9c, EUA-B9c | reescritas dentro da regra; nada a fazer |

### Achados da rodada 9 e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| Quatro textos em português apareceram em aula em inglês fora do alcance da guarda ("Faltou marcar:", selo "3 seguidas", "Profa. Lia", "1,5 m"); o Opus corrigiu além do limite do prompt, em commit separado | EUA-A9 | aceito pelo controlador: mesma natureza dos 83 da parte 2 |
| O StoreKit local é só brasileiro; a tela de planos em inglês mostra "The store isn't responding" | EUA-A9 | EUA-A10p prepara configuração de teste dos EUA com preço provisório; o preço real espera D6 |
| `legal.ts` aponta o inglês para as páginas em português e para o EULA padrão da Apple | EUA-B10 | bloqueado até as páginas em inglês existirem (D2, D4, D9); EUA-B11p deixa as páginas prontas para publicar |
| Abrir os EUA no console publica na hora a versão atual, em português e com o nome antigo | EUA-B10 | disponibilidade é o último passo do roteiro, depois da aprovação |
| O app em inglês mostra "Radiant Unlimited" e "Radiant" em várias telas; a D2 pede outro nome nos EUA | controlador, nas capturas | o nome é parâmetro do catálogo desde a EUA-A2; troca quando o dono escolher |
| "Golden" na tela de decorações e "Gold Card" na tela de planos; maiúsculas diferentes para a mesma ação; seta dos links legais cai para a linha de baixo; botão "Close quiz" no leitor de tela | EUA-A9, EUA-B10 | EUA-A10p |
| A revisão sem item devido mostra "Content Updated", nos dois idiomas | EUA-A4c, EUA-A9 | muda o português; decisão do dono |
| Título da m09 usa "Exam Prep", expressão que a D1 tirou da loja | EUA-B10 | tecnólogo (D5), junto com "exam room" |
| O repositório passou a ser aberto em `/Volumes/Conteudo/Developer/Radiant`, e a worktree da faixa B é `.claude/worktrees/eua-b` | EUA-B10 | prompts usam os caminhos novos |

### Achados da rodada 10 e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| Aparelho só em espanhol abre o app em português: o idioma padrão é pt-BR quando não há português nem inglês na lista | EUA-A10p | decisão do dono; muda a ADR de idiomas |
| A tela de planos com preço em dólar não saiu por automação: o StoreKit de teste só vale com o app lançado pela janela do Xcode, e o build Debug guardado é de setembro | EUA-A10p | passo manual depois do preço (D6) |
| A tela de conquista bloqueada diz "Unit complete" e "Locked until the unit is complete" ao mesmo tempo; as 20 falas do Pixel não aparecem em tela nenhuma; o lembrete seguiu desligado depois de permitir | EUA-A10p | defeitos do app atual, nos dois idiomas; fila do dono |
| A seta dos links legais caía para a linha de baixo nos dois idiomas; corrigida, com mudança visível também no português | EUA-A10p | aceito: é conserto de leiaute |
| Sentry desligado em produção e nenhum analytics remoto: falhas e conversão só aparecem pelos relatórios da Apple | EUA-B11p | registrado no acompanhamento; ligar é decisão do dono |
| `CFBundleLocalizations` não está declarado em `app.json`; sem ele a App Store pode não listar o inglês | EUA-B11p | conferir no prebuild da versão candidata (EUA-A10) |
| Oito defeitos do português reunidos com arquivo e correção sugerida | EUA-B11p | `EUA-B11p-retorno.md`; o dono decide a entrada na fila |
| As duas IAs receberam o mesmo prompt de novo em 2026-12-10 e pararam ao ver a task pronta, sem refazer | controlador | comportamento certo; nada a corrigir |

### Achados da rodada do nome e onde cada um entra

| Achado | Origem | Destino |
| --- | --- | --- |
| A tela de planos em inglês mostra US$ 2.99 por mês e US$ 22.99 por ano, vindos da loja de teste da Apple e não do arquivo local; a origem não foi verificada, mas indica que as assinaturas já têm um preço em dólar atribuído pela Apple | EUA-A11n | dono confere no App Store Connect antes de decidir a D6 |
| O Xcode 27.2 recusa dependências com alvo abaixo do iOS 15; o build local só passou com o alvo elevado numa cópia fora do repositório | EUA-A11n | resolver antes do build de produção (EUA-A10) |
| O Info.plist base, usado quando o iOS não acha o idioma, ainda diz Radiant e tem o pedido de notificação em português; no simulador em espanhol o iOS usou o inglês e mostrou RadCadence | EUA-A11n | rever quando a marca sair do advogado |
| Com a lista `[en-US, pt-BR]` o app abre em inglês: vale o primeiro idioma reconhecido; o texto do prompt sugeria o contrário e o executor seguiu a decisão registrada | EUA-A11n | controlador confirma: fica a ordem do aparelho |
| O lembrete personalizado junta modelo em inglês com título de aula que pode vir em português; está desligado por padrão | EUA-A11n | tratar quando o lembrete for ligado |
| A subflow comum do Maestro que fecha o menu do dev client só funciona com o aparelho em inglês | EUA-A11n | fila técnica; os roteiros novos fecham o menu por conta própria |
| As páginas legais em inglês ficariam em `saudediagnostica.com/radcadence/en/…`, no mesmo servidor das de português | EUA-B11n | dono decide se o domínio serve para a marca nos EUA antes de publicar |

## 6. O que o pedido não citava e entrou no plano

- **Marca.** "RadiAnt" já existe em radiologia; a checagem está na EUA-B1 (D2).
- **Vendedor e impostos.** Conta da empresa e formulários fiscais das lojas (D3).
- **Android.** Sem acesso de produção, o lançamento nos EUA é só iOS (D7).
- **Revisão humana.** Advogado dos EUA (D4) e tecnólogo dos EUA (D5).
- **Unidades e termos de lá**, que tradução literal não resolve (EUA-B2, D8).
- **Texto dentro de figuras**, rótulos de acessibilidade, widgets e notificações.
- **Fluxos de teste presos ao texto em português** (EUA-A3).
- **Termos de Uso**, que hoje não existem, e contato público em inglês (D9).
- **Leis estaduais** de idade em loja e de renovação automática (EUA-B1).
- **Preço em dólar** com pesquisa de concorrentes (D6).
- **Suporte e acompanhamento em inglês** depois do lançamento (EUA-B11).

Fora do escopo desta onda: outros países de língua inglesa, analytics remoto
(mudaria a ficha de privacidade), anúncios pagos e a API pública.

## 7. Skills externas vistas em 2026-11-29 (nenhuma instalada)

Busca com `npx skills find`. Só entram se uma task precisar, com aprovação do
dono: `rorkai/app-store-connect-cli-skills@asc-metadata-sync` (8,4 mil
instalações) e `@asc-subscription-localization` (7,3 mil), para a EUA-B10;
`coreyhaines31/marketingskills@aso-audit` (17,8 mil) e
`appeeky/aso-skills@localization` (3,8 mil), para a EUA-B4. Para conformidade
jurídica não apareceu nada com mais de 4 instalações.
