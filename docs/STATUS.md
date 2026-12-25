# Radiant — Status

**Único documento de estado vivo do projeto.** Diz o que é verdade **agora** e
nada mais. O que está executável fica na [`FILA.md`](FILA.md); o plano, no
[roadmap](plans/2026-07-27-radiant-launch-roadmap.md); as decisões, em
[`adr/`](adr/).

**Regra que mantém este arquivo curto:** quando uma afirmação deixa de ser
atual, ela sai daqui **no mesmo run** e vai, sem edição, para o fim de
[`archive/STATUS_historico.md`](archive/STATUS_historico.md). Nada de narrar o
passado aqui. Por isso, **todo run do Loop que edita este arquivo declara
também o histórico** no `abrir.mjs`: depois de aberto, o escopo não se amplia. Em 2026-09-23 este arquivo tinha 1.319 linhas e se contradizia:
dizia que a 1.3.1 estava no ar e, logo abaixo, que tinha sido rejeitada.

Toda afirmação traz **a data da medição** e, quando existe, **o comando que a
remede**. Contagem envelhece e comando não: remeça antes de decidir.

---

## Produção — o que o usuário tem hoje

| Frente | Estado | Medido em |
| --- | --- | --- |
| **Ondas 2 e 3 abertas no console, 1.9.1 liberada** | **Em 2026-12-24**, com ordem do dono: versão **1.9.1 (26)** aprovada pela Apple e liberada (`READY_FOR_DISTRIBUTION`), e **África do Sul, Índia, Nigéria, Irlanda, Portugal, Angola e Moçambique abertos**: as duas assinaturas e depois o app. O console mostrou os preços da tabela na confirmação (ZAR 599,99/2.999,99, INR 2.999/14.999, NGN 49.900/249.900, EUR 34,99/169,99, USD 29,99/149,99). Lido de volta: assinaturas em 14 países; app nos sete novos em `PROCESSING_TO_AVAILABLE`. A 1.9.1 leva `RadTech Daily` a todo português fora do Brasil (INT-A4, PR 164) e a ficha `pt-PT` (INT-C5, PR 163); a política em português com RGPD (INT-B4, PR 162) foi publicada em 2026-12-23. **Páginas públicas lidas às 09h55:** as sete no ar com a 1.9.1 e os preços da tabela; Portugal em `pt-PT`, e **Angola e Moçambique em inglês**, não em português. **Preço de Angola e Moçambique corrigido** por ordem do dono, por estar alto para a renda local: de USD 29,99/149,99 para **USD 1,99/14,99 a partir de 2026-12-25**, agendado e lido de volta nas duas assinaturas. **Não medido:** o preço novo na página pública; a mesma conta para Índia e Nigéria; nome sob o ícone e widget não vistos em iPhone; as capturas de tela de Portugal, Angola e Moçambique são as do Brasil, com "Radiant". [Evidência](evidence/2026-12-19-abertura-internacional/k-envio-1-9-1-e-ondas-2-3.md). O app está à venda em 14 países no console. | 2026-12-24 |
| **Ondas 2 e 3 decididas** | Em 2026-12-23 o dono decidiu ([ADR](adr/ADR-2026-12-23-abertura-internacional-ondas-2-e-3.md)): União Europeia **como não comerciante**, com a declaração que já estava no console; **Irlanda abre com a onda 3**; **Portugal depois**, com ficha em `pt-PT` de nome `RadTech Daily` e a seção do RGPD na política. Os 14 preços de África do Sul, Índia, Nigéria, Angola, Moçambique, Irlanda e Portugal foram agendados para **2026-12-24** e lidos de volta (ZAR 599.99/2999.99, INR 2999/14999, NGN 49900/249900, USD 29.99/149.99, EUR 34.99/169.99). Nenhum dos sete estava aberto nessa data; **abertos em 2026-12-24** (linha acima). | 2026-12-23 |
| **Onda 1 aberta no console** | **Canadá, Reino Unido, Austrália e Filipinas abertos em 2026-12-23**, com ordem do dono: o app e as duas assinaturas, depois de ler os oito preços em vigor (CAD 39.99/199.99, GBP 29.99/149.99, AUD 49.99/249.99, PHP 1490/7490). Lido de volta: assinaturas disponíveis em sete países (BRA, USA, NZL, CAN, GBR, AUS, PHL); app nos quatro novos em `PROCESSING_TO_AVAILABLE`. **No ar no mesmo dia:** lidas pelo controlador em 2026-12-23, por volta das 10h30 (America/Bahia): as quatro respondem 200, com `RadTech Daily`, subtítulo `Radiography Study & Review`, versão 1.9.0 com as novidades aprovadas, e os preços da tabela (CAD 39.99/199.99, GBP 29.99/149.99, AUD 49.99/249.99, PHP 1,490/7,490). Idioma da página: `en-CA`, `en-GB`, `en-AU` e, nas Filipinas, `en-GB`. Brasil e Estados Unidos também mostravam a 1.9.0. A consulta `itunes.apple.com/lookup` ficou atrás da página (vazia nas quatro lojas novas, 1.8.0 e 12+ na Nova Zelândia): **não serve para medir disponibilidade, versão nem classificação nas primeiras horas**. Conferência completa na INT-C3 (PR 159). O app está à venda em sete países. Não visto num iPhone com conta de nenhum deles. | 2026-12-23 |
| **App Store, 1.9.0 liberada** | **Aprovada pela Apple e liberada pelo dono em 2026-12-23** (e-mail de aprovação da submissão `f95c21f4`; console em `READY_FOR_DISTRIBUTION`). Na hora da liberação a consulta pública ainda devolvia a 1.8.0 em Brasil, Estados Unidos e Nova Zelândia; a Apple dá até 24 horas. Antes: **`1.9.0 (25)` enviada à revisão da Apple em 2026-12-22** (submissão `f95c21f4`, `WAITING_FOR_REVIEW`, liberação manual). Build `afa16b58` do EAS, da `main` em `1ac650f3`. Leva o termo genérico nas aulas e no app, a data sem ambiguidade em inglês, o widget no idioma do app e as correções de conteúdo de 2026-12-19. As duas perguntas novas de classificação etária foram respondidas com "não"; a classificação segue +13. Detalhe em [`k-envio-1-9-0.md`](evidence/2026-12-19-abertura-internacional/k-envio-1-9-0.md). **Não vista em aparelho.** | 2026-12-22 |
| **App Store, no ar** | **`1.8.0 (24)` aprovada pela Apple em 2026-12-18** (e-mail "Review of your submission is complete" às 19:08, America/Bahia, submissão `3df20cbb`, cinco itens aceitos) **e liberada pelo dono em 2026-12-19**, para todos de uma vez. A consulta pública da App Store brasileira (`itunes.apple.com/lookup?id=6797078156&country=br`) devolveu a 1.8.0, liberada às 10:07, com as novidades em português aprovadas. **Disponível no Brasil e, desde 2026-12-19, nos Estados Unidos** ([seção do lançamento](#lançamento-nos-eua--no-ar-medido-em-2026-12-19)). | 2026-12-19 |
| **Atualização OTA** | Nenhuma no canal `production`: o que roda é exatamente o binário. | 2026-09-23 |
| **Google Play** | **Produção inativa; acesso de produção ainda não liberado.** Lido no Play Console em 2026-11-18: o teste fechado `alpha` tem a `1.3.0 (4)` no ar (publicada em 2026-07-31) e **5 testadores participando**, dos 12 que o Google exige por 14 dias antes de liberar "Solicitar a produção". A **`1.6.0 (7)` foi enviada à revisão do teste fechado em 2026-11-18** pelo agente, por ordem do dono; estado lido logo depois: "Alterações em análise". Publicação gerenciada desativada: aprovada, ela vai direto aos testadores. Há um aviso do console para declarar o status de comerciante até fevereiro de 2027. | 2026-11-18 |
| **API pública** | Inativa: HTTP 502 em `/health` e `/ready`, reconfirmado em 2026-10-14. DNS medido `143.95.208.237`; SSH no VPS histórico recusado, sem identificar origem atual nem mudar configuração. Sync remoto permanece desligado. [Remediação local](evidence/2026-10-14-qa-remediacao.md). O código da API na PR #69 recebeu correções de segurança e de sincronização em 2026-11-10, sem deploy ([auditoria](evidence/2026-11-10-auditoria.md)). | 2026-10-14 |

```bash
curl -s 'https://itunes.apple.com/lookup?id=6797078156&country=br' | python3 -c "import json,sys;print([(r['version'],r['currentVersionReleaseDate']) for r in json.load(sys.stdin)['results']])"
cd radiant-app && npx eas update:list --branch production --limit 3 --non-interactive
for p in health ready v1/content/catalog; do curl -s -o /dev/null -w "$p %{http_code}\n" https://api.radiant.ascendcreative.com.br/$p; done
```

O estado do Play só se mede abrindo o Play Console; não há comando.

## Revisão das animações no padrão Blender — numa PR em rascunho, duas levas aprovadas pelo dono, medido em 2026-12-25

O dono pediu em 2026-12-24 a revisão de todas as animações e 3Ds do app no padrão das cenas
do Blender. Feito na noite de 24 para 25, na branch `blender/revisao-animacoes-3d`:
[evidência e avaliações](evidence/2026-12-24-revisao-blender/README.md). **Nada disto está na
`main` nem no app publicado.**

- **Avaliação:** 192 itens em quatro lotes; 4 no padrão (todos entre as sete cenas já
  aprovadas), 112 abaixo, 41 de anatomia ou exame, que ficam fora por regra do dono.
- **Vídeo no conceito da aula** (`concept.video`) e **nove cenas novas em aulas**: m04-03,
  m05-01, m06-01, m06-04, m10-03, m19-03, m19-04, m29-01 e m33-05; o `inverso-do-quadrado`
  entrou na m21-05. As duas cenas antigas com emenda no piso foram renderizadas de novo.
- **Três cenas prontas e fora das aulas** (m26-03, m32-02, m32-03), porque pedem mudar texto
  de aula. **Amostra** de medalha 3D fora do app.
- **Aceite do dono em 2026-12-25:** as nove cenas em aula e o `inverso-do-quadrado`, vistos no
  simulador de iOS (uma captura por cena, com o vídeo tocando). Ele mandou seguir.
- **Segunda leva, mesmo dia, sete cenas em conceitos, aprovadas pelo dono no simulador:** m19-02
  (`retificacao-de-onda`), m21-04 (`produto-dose-area`), m22-01 (`histograma-e-lut`), m22-02
  (`realce-e-suavizacao`), m22-05 (`compressao-de-imagem`), m29-02 (`linha-do-tempo-tr-te`) e
  m32-01 (`ciclo-de-testes`).
- **Não visto:** nenhuma cena do início ao fim (uma captura por cena); nada em aparelho,
  Android ou VoiceOver. O merge da PR 197 espera a ordem do dono.

## Trilha 15% maior, formatos novos e espanhol — na `main`, espanhol ligado para a próxima build, falta a build, medido em 2026-12-24

O dono pediu em 2026-12-23 a trilha `rtg-2026` 15% maior: 6 unidades novas (de 40 para
46), em português, inglês e espanhol neutro, sem regionalização, e aprovou os seis temas
(M33 a M38). As animações são vídeo mudo renderizado no Blender, por decisão dele.
[Plano e quadro das tasks](plans/2026-12-23-trilha-mais-15.md),
[ADR](adr/ADR-2026-12-23-trilha-mais-15.md). **Está tudo na `main` desde a noite de
2026-12-24, por ordem do dono ("pode resolver isso"); nada disto está no app publicado.**
Entraram as PRs #165 a #189 (a pilha da trilha), #170, #181 e #190 a #192. O CI da
`main` passou em `d5cdea4b` e `ed494977`; o de `5ec3203f`, com as três últimas, ainda
passou depois.

- **Unidades novas:** M33 a M38 no app nos três idiomas: 46 unidades e 291 aulas por
  idioma. Poucas aulas foram vistas na tela; as demais têm só o verificador e os testes.
- **Vídeo no `explainer`:** tocador com o Skia 2.2.20 e sete cenas no registro, **todas
  aceitas pelo dono** em 2026-12-24. **Não visto:** aparelho, build de produção e
  Android. Levar isso às lojas pede build nova.
- **Espanhol:** as 46 unidades, atrás da flag `ENABLE_SPANISH`. **Ligada no perfil de produção do `eas.json` em 2026-12-24**, depois de o dono aprovar o texto das páginas legais; o padrão do código segue desligado, então o espanhol só aparece numa build de produção nova. O
  app foi percorrido em espanhol no simulador (73 capturas, 17 achados) e dez achados
  foram corrigidos; a correção muda também o português e o inglês (o preço mensal
  equivalente do plano anual segue o formato do preço da loja). Seguem sem correção: as
  abas em inglês no leitor de tela, os códigos "M04" nas dicas e a página de privacidade
  em inglês. Sem leitura de falante nativo; 87 termos do glossário "não verificado".
- **Decisões do dono em 2026-12-24:** o nome em espanhol é "RadTech Daily"; Paula e
  Carla recebem o retrato da paciente pelo nome, no código; as páginas legais em
  espanhol são traduzidas em rascunho e **o espanhol só liga depois de ele ler o
  texto**; a build vem depois das correções.
- **Correções da TRI-A12, na `main`:**
  - a Home reabria longe do ponto do aluno. A lista só deixava rolar até a última linha
    já medida e desistia após três lotes. Medido no simulador com M02, M17, M16 e M36, e
    com o maior texto. **Android não foi visto**, e `maintainVisibleContentPosition` tem
    outra implementação lá. [Evidência](evidence/2026-12-24-home-ancora/README.md);
  - Paula (M27) e Carla (M16), as duas únicas pacientes sem tratamento no nome, passam
    ao retrato da paciente. É uma lista de dois nomes: outra paciente sem tratamento
    precisa entrar nela;
  - o retorno do erro em inglês não sai mais com "certo" e "errado" em português (PR
    #170), e a "Ms. Marta" não aparece mais com o retrato do senhor (PR #181).
- **Páginas legais em espanhol: publicadas em 2026-12-24 por SSH, com ordem do dono na
  conversa.** Privacidade e ajuda em `saudediagnostica.com/radtech-daily/es/privacy/` e
  `/es/support/`; HTTP 200 sem redirecionar, e o SHA-256 lido pela URL pública é o dos
  arquivos de `docs/legal/es/` (`a793b6f2…` e `d6aacf9c…`). As quatro páginas em inglês
  e em português seguiram respondendo 200. O app em espanhol aponta para elas; os termos
  são o contrato padrão da Apple. Sem revisão jurídica nem de falante nativo. **As
  páginas em inglês e em português, no ar, ainda dizem 40 unidades e 253 aulas.**
- **Falta:** build do iOS, com o login da Apple do dono (a versão no repositório passou a 1.10.0 em 2026-12-24; a 1.9.1 é a que está no ar); ver o app em espanhol numa
  build de produção e no aparelho; Android. A figura de conceito repetida em seis das
  sete aulas da M33 segue sem troca: pede imagem real com licença.
- **Depois desta trilha:** o dono quer rever as animações e os 3Ds do app inteiro no
  padrão do Blender (dito em 2026-12-24). Ainda sem inventário nem plano.

## Trilha dobrada (1.7) — fases A, B e lotes 1 a 4 da C em branches; figuras em troca, medido em 2026-11-19

O dono pediu em 2026-11-18 a trilha `rtg-2026` com o dobro do tamanho (cerca de 48
unidades e 310 aulas), sem lei brasileira nem código de ética e com menos texto.
[Desenho aprovado](superpowers/specs/2026-11-18-trilha-dobrada-design.md),
[ADR](adr/ADR-2026-11-18-trilha-internacional-e-dobrada.md). São cinco fases: A base
internacional, B formatos, C unidades irmãs, D conversão das aulas atuais, E integração.

**Fase A, na branch `claude/trilha-dobrada`, sem merge:** as 24 unidades passam no
verificador com a régua nova de referência nacional (eram 260 ocorrências, 130 no
texto das aulas); 17 unidades foram reescritas ou tiveram fontes trocadas; nenhum
item mudou de identificador, tipo, papel ou marca de segurança (105 itens de segurança
antes e depois). Quatro revisões independentes, 63 correções aplicadas.
[Plano](superpowers/plans/2026-11-18-trilha-dobrada-fase-a-base-internacional.md),
[evidência](evidence/2026-11-18-base-internacional/README.md). **Nada foi visto em
aparelho.** PR #89, em rascunho.

**Fase B, na branch `claude/trilha-dobrada-fase-b`, empilhada na A, sem merge (medido em
2026-11-19):** a aula-fonte passa a aceitar `hotspot`, `label`, `risk-hunt`,
`parameter-lab`, `conversation`, `blitz`, `bench` e o `visual` do conceito, cada um
com tela, regra de acerto, verificador, gerador e roteiro do Maestro. São 16 tipos de
interação e um catálogo de 16 diagramas em código (11 laços, 3 dirigidos por controle,
2 parados). O verificador ganhou a régua "toda aula tem ao menos uma múltipla escolha".
Os 24 lotes gerados não mudaram: nenhuma aula publicada usa formato novo ainda.
Gate do app: 4.123 testes, saída 0; testes de conteúdo 407 de 408 (a
falha, `register-source`, é da worktree, que não tem o arquivo local do livro piloto).
[Plano](superpowers/plans/2026-11-19-trilha-dobrada-fase-b-formatos.md),
[ADR](adr/ADR-2026-11-19-formatos-da-trilha-dobrada.md),
[evidência](evidence/2026-11-19-formatos/README.md). PR #90, em rascunho. **Nenhum
formato novo foi visto em simulador ou aparelho; os laços foram revisados em quadros
parados.**

**Fase C, lote 1, na branch `claude/trilha-dobrada-fase-c-lote-1`, empilhada na B, sem
merge (medido em 2026-11-19):** quatro unidades irmãs, 24 aulas: M17 (segurança do
paciente na sala, depois da M01), M18 (esqueleto, articulações e marcos, depois da
M02), M19 (eletricidade, tubo e gerador, depois da M03) e M20 (sistemas do corpo,
depois da M15). O catálogo ganhou 18 diagramas e tem 34. O inventário mede 28 unidades
e 181 aulas; as quatro novas têm de 47,9% a 50,0% de passos de texto ou formato antigo,
passo visual em 6 de 6 aulas e 9 ou 10 famílias de interação. A trilha inteira segue em
73,7%, porque as 24 unidades anteriores esperam a fase D. Cada unidade tem parecer de
revisão independente por IA (71 correções ao todo), não por profissional da área. Na
M19, quatro das sete fontes são Wikipedia ou Wikibooks, para fatos de física. Um
defeito da fase B foi consertado aqui: a figura tocável animava o laço sob alvos
parados. Gate do app: 4.179 testes, saída 0; testes de conteúdo e de roteiros 407 de
408 (a mesma falha de ambiente da fase B).
[Plano](superpowers/plans/2026-11-19-trilha-dobrada-fase-c-unidades-irmas.md),
[evidência](evidence/2026-11-19-unidades-irmas/README.md). PR #91, em rascunho. **Nada
foi visto em simulador ou aparelho; os diagramas foram conferidos em quadros parados.**
Faltavam cinco lotes.

**Fase C, lote 2, na branch `claude/trilha-dobrada-fase-c-lote-2`, empilhada no lote 1,
sem merge (medido em 2026-11-19):** mais quatro unidades irmãs, 24 aulas: M21
(radiobiologia e dosimetria, depois da M04), M22 (processamento, exibição e
informática da imagem, depois da M05), M23 (leitura crítica da imagem, depois da M06)
e M24 (membro inferior, pelve e coluna, depois da M07). O catálogo ganhou 17 diagramas
e tem 51; três deles são esquemas desenhados de radiografia de tórax, não imagens
reais. O inventário mede 32 unidades e 205 aulas; as quatro novas têm de 47,9% a 50,0%
de passos de texto ou formato antigo, passo visual em 6 de 6 aulas e 10 ou 11 famílias
de interação. São as primeiras unidades a usar o laboratório de parâmetros (M21) e a
bancada (M23). Cada unidade tem parecer de revisão independente por IA (70 correções
ao todo). Gate do app: 4.230 testes, saída 0; testes de conteúdo e de roteiros 407 de
408 (a mesma falha de ambiente).
[Evidência](evidence/2026-11-19-unidades-irmas/README.md). PR #93, em rascunho. **Nada
foi visto em simulador ou aparelho.** Faltavam quatro lotes.

**Fase C, lote 3, na branch `claude/trilha-dobrada-fase-c-lote-3`, empilhada no lote 2,
sem merge (medido em 2026-11-19):** mais quatro unidades irmãs, 24 aulas: M25 (crânio,
face e exames no leito, depois da M08), M26 (exames contrastados e fluoroscopia, depois
da M09), M27 (criança, idoso e gestante na aquisição, depois da M16) e M28 (anatomia
seccional II, depois da M10). O catálogo ganhou 17 diagramas e tem 68. É o primeiro
lote com imagens reais novas, por decisão do dono em 2026-11-19 ("Radiografias reais"):
cinco, do Wikimedia Commons, uma radiografia de crânio de perfil (CC BY 3.0) e quatro
tomografias de um mesmo exame (CC0). Sobre a imagem real os itens só perguntam a
projeção, o plano e qual corte está mais alto; a anatomia fina fica nos diagramas. Não
se achou, com licença aceita, crânio de frente, exame com bário nem mão de criança e
de adulto. O inventário mede 36 unidades e 229 aulas; as quatro novas têm de 47,9% a
50,0% de passos de texto ou formato antigo, passo visual em 6 de 6 aulas e 9 a 11
famílias de interação. Cada unidade tem parecer de revisão independente por IA (70
correções ao todo). Gate do app: 4.281 testes, saída 0; testes de conteúdo e de
roteiros 407 de 408 (a mesma falha de ambiente). A linha de base do contrato de texto
ganhou um teto para `rtgImages.ts`, porque a licença "CC BY 3.0" conta como rótulo em
maiúsculas.
[Evidência](evidence/2026-11-19-unidades-irmas/README.md). **Nada foi visto em
simulador ou aparelho.** Faltavam três lotes.

**Fase C, lote 4, na branch `claude/trilha-dobrada-fase-c-lote-4`, empilhada no lote 3,
sem merge (medido em 2026-11-19):** as quatro últimas unidades irmãs do núcleo, 24
aulas: M29 (sequências, contraste e artefatos básicos de RM, depois da M11), M30
(densitometria óssea e composição corporal, depois da M12), M31 (outros campos:
veterinária, forense e pesquisa, depois da M13) e M32 (controle de qualidade de
equipamentos e níveis de referência, depois da M14). O catálogo ganhou 18 diagramas e
tem 86. Este lote não tem imagem real nova. O inventário mede 40 unidades e 253 aulas;
as quatro novas têm 50,0% de passos de texto ou formato antigo, passo visual em 6 de 6
aulas e 9 ou 10 famílias de interação. Cada unidade tem parecer de revisão independente
por IA (68 correções ao todo). Gate do app: 4.335 testes, saída 0; testes de conteúdo e
de roteiros 407 de 408 (a mesma falha de ambiente).
[Evidência](evidence/2026-11-19-unidades-irmas/README.md). **Nada foi visto em
simulador ou aparelho.** Faltavam dois lotes, as oito irmãs das especializações.

**Figuras reprovadas e em troca (2026-11-19).** O dono viu as figuras em código e as
reprovou. O lote 5 da fase C parou antes de qualquer aula ser escrita. Por uma amostra e
um piloto no app, ele escolheu um método por tipo: acervo aberto para anatomia e a skill
`anatomy` para equipamento e cena
([ADR](adr/ADR-2026-11-19-figuras-por-tipo.md),
[plano](superpowers/plans/2026-11-19-troca-das-figuras.md)). A base técnica (fase 0 do
plano) está na branch `claude/figuras-base`, sobre o lote 4, sem merge: movimento com
fases e curva, conversor de arte versionado, registro de origem e crédito das figuras,
regra do verificador que prende as áreas de toque de cada figura que tem arquivo de
alvos (hoje, só o crânio) à estrutura que nomeiam e ao rótulo que a aula mostra,
gerador de roteiros de prova e orçamento de peso. **Uma figura está na arte nova no app
(2026-11-19): o crânio de perfil (acervo, domínio público), na M25.01, com os alvos
remarcados e presos.** A cena do raio X móvel no leito, feita com a `anatomy`, foi
provada no piloto e medida, mas **saiu do app em 2026-11-19**: ela não tem dois dos cinco
alvos que a M25.05 cobra (a pessoa sem avental junto à cabeceira e o leito vizinho), e a
aula voltou à figura antiga, com os alvos que sempre bateram com ela. A cena volta
refeita na fase 2, com esses alvos. Os números de peso, medidos em 2026-11-19 com as
duas figuras, continuam valendo como medição: o bundle JS passou de 13,38 para
13,67 MiB, e a projeção para as 72 figuras usadas é de 6,71 MiB de figuras (6,47 MiB a
mais no bundle), numa faixa de 3,5 a 10,3 MiB de figuras; no emulador Android o leito
apareceu menos de 0,3 s depois do toque
([orçamento](evidence/2026-11-19-figuras/orcamento.md)). **Visto rodando em 2026-11-19: o
crânio no simulador de iPhone e no emulador Android; o leito novo só no piloto e no
Android, e hoje fora do app. Não visto: aparelho físico, uma cena animando numa aula
real, e as 70 figuras restantes.** Três
defeitos dos roteiros de prova no Android ficaram pendentes (o roteiro que fecha o menu
do dev client e a rolagem dos grupos de classificar); a prova usou contornos
temporários. As PRs #89 a #95 seguem com a arte antiga. Esperam o dono: o método para
gráficos, fluxos e esquemas de radiografia, o destino da pilha de PRs e a retomada dos
lotes 5 e 6.

**Figuras: fase 1 (anatomia por acervo) e fase 2 (cenas do kit), medido em 2026-11-20 e 21.** Na branch
`claude/figuras-fase-1`, PR #97 em rascunho sobre a #96, sem merge. **23 figuras estão
no app em arte de acervo** (19 até o lote 1E e 4 do lote 1F) (Servier Medical Art, DBCLS/Togopic, LadyofHats e outros,
todas CC BY ou domínio público), com crédito, alvos presos e aulas ajustadas. Onze
entraram nos lotes 1A a 1D: crânio de perfil, esqueleto, articulação sinovial, linhas
do crânio, regiões da coluna, vértebra típica, joelho, ossos do pé, trato digestivo,
marcos de superfície e sistema nervoso. Oito entraram no lote 1E, depois de o dono
decidir, em 2026-11-20, o que fazer com as que o acervo não cobria
([ADR, adendo de 2026-11-20](adr/ADR-2026-11-19-figuras-por-tipo.md)): fêmur e quadril
(composição de duas peças do mesmo autor, com a posição medida pela linha de Shenton),
respiração e circulação dupla (paradas; a respiração traz dois estados lado a lado),
seios da face em duas figuras (corte e frente), sistema urinário, o recorte ampliado de
bexiga e uretra para a M26.06 e o contraste no corpo em dois painéis. **Quatro entraram
no lote 1F em 2026-11-20** ([1F](evidence/2026-11-19-figuras/lote-1F.md)): a pelve de
frente inteira (Servier) para o rotular da M24.04, agora com três fichas (acetábulo e
sínfise saíram: a arte não desenha o primeiro e o marcador esconde 97% da segunda); o
recorte ampliado `pelve-de-frente-recorte` para o tocar do forame obturado; o osso longo
como o **fêmur inteiro do Servier**, por escolha do dono em 2026-11-20 depois de ver lado
a lado essa arte e a do Pbroks13 em corte (só uma ponta). O rotular da M18.02 ficou com
epífise proximal, diáfise e epífise distal; a cavidade, o osso esponjoso, a placa de
crescimento e a cartilagem ficam no texto da aula, e o marcador esconde cerca de um quarto
de cada epífise. A fala do Caio na cena da M18.02 passou, por decisão do dono, a "Trouxe
este fêmur de modelo para a turma ver as partes.", que combina com a figura inteira; e a
coluna, agora **só em corte
sagital** (Servier), porque a vista axial disponível era um disco em perspectiva, e não
um corte. **No lote 1F, a arte anterior do osso longo derrubava o app no iOS** (SIGABRT no
`react-native-svg`, degradê sem `id`): o conversor passou a remover degradê sem
referência, e uma guarda no teste do registro barra qualquer spec com degradê sem `id`.
**Ficam com a figura antiga:** os três cortes axiais da m28 (sem
arte aberta; método a decidir junto com gráficos e esquemas) e a composição do corpo
inteiro (é esquema de exame, passa à fase dos esquemas). **Imagem gerada foi testada e
abandonada para anatomia em 2026-11-20:** duas tentativas da pelve de frente erraram
posição e limite de osso. Cada lote teve integração, revisão independente por IA e
correções ([1A](evidence/2026-11-19-figuras/lote-1A.md),
[1B](evidence/2026-11-19-figuras/lote-1B.md), [1C](evidence/2026-11-19-figuras/lote-1C.md),
[1D](evidence/2026-11-19-figuras/lote-1D.md), [1E](evidence/2026-11-19-figuras/lote-1E.md),
[1F](evidence/2026-11-19-figuras/lote-1F.md)).
Gate do app em `442a8e7e`, Node 20.20.2: 297 suítes, 4.547 testes, saída 0. **Fase 3 (2026-11-21): produzida (14 gráficos pela gramática aprovada pelo dono), revisada, corrigida e vista no iPhone; gate em `70327d47` com 297 suítes e 4.611 testes; a frase de eixos da retificação entrou no corpo do conceito em 2026-11-22, com 80 palavras** ([fase-3](evidence/2026-11-19-figuras/fase-3.md)). **Acervo próprio (2026-11-22, noite):** cinco figuras passaram a exame real do acervo do dono, anonimizado e em CC BY 4.0 com o crédito dele: os cortes axiais de abdome superior, pelve e pescoço da m28, por TC; e as ponderações T1, T2 e FLAIR e a supressão de gordura da m29, por RM. Foram revisadas por IA, corrigidas e vistas no iPhone. O gate de `bdc9fc3a`, no Node 20.20.2, deu 297 suítes, 4.612 testes e saída 0 ([imagens-vps](evidence/2026-11-19-figuras/imagens-vps.md)). O gerador de roteiros Maestro passou a centralizar o botão da bancada, e a M23.05 foi capturada. Ficam com o desenho as figuras de artefato de objeto, do detector e de RM e a do monitor. **Imagens reais (2026-11-22):** o dono achou "pessimas" as 13 figuras que a fase 5 tinha mantido e reprovou duas rodadas de amostra desenhada em código e no kit, por terem "cara de conteudo feito por ia". Quatro dessas figuras passaram a imagem real de exame com licença aberta, pelo caminho `imageId`: a radiografia de tórax da M23 (CC0) e três imagens de DXA da M30 (CC BY: quadril e coluna, coluna com cimento, corpo inteiro). Foram revisadas, corrigidas e vistas no iPhone, 5 de 6 telas; o gate de `d60265c1`, no Node 20.20.2, deu 297 suítes, 4.612 testes e saída 0 ([imagens-reais](evidence/2026-11-19-figuras/imagens-reais.md)). Os três cortes axiais ficam, por decisão do dono. Seis figuras ficam sem solução aberta: os artefatos de objeto, do detector e de RM, o monitor, as ponderações e a supressão de gordura. **Fase 4 (2026-11-21 e 22): feita.** São 3 fluxos com ícones do Lucide. O dono aceitou a licença ISC em 2026-11-21, só para ícones; para arte, a regra continua CC0, domínio público ou CC BY. Os fluxos foram revisados e corrigidos: quatro ícones com desenho herdado do Feather foram trocados. Desde 2026-11-22, a tela de créditos liga cada imagem ao texto da licença. As 5 telas foram vistas no iPhone em 2026-11-22, e o gate de 2026-11-22, Node 20.20.2, deu 297 suítes, 4.612 testes e saída 0 ([fase-4](evidence/2026-11-19-figuras/fase-4.md)). Itens de aula
adaptados pela política "adaptar o item" em m18, m20, m24, m25, m26 e m28. As 23 figuras
somam 2.900.381 bytes de SVG (medido em `368029c3`), contra o teto de 8.116.109 do teste;
a respiração tem uma exceção
nomeada de peso (401 KiB, teto de 480 só para ela), não medida no Android
([orçamento, seção 7](evidence/2026-11-19-figuras/orcamento.md), medido com 11 figuras).
**Visto no simulador de iPhone em 2026-11-20: as 23 figuras, em pelo menos um passo de
aula cada. Não visto: Android e aparelho físico para essas figuras.** O roteiro
`m18-aula-02` reprova no passo de classificar (a rolagem não leva ficha e grupo à tela),
e a captura do osso longo saiu por uma cópia fora do repositório. Nos itens de
rotular e de tocar, o selo numerado cobria parte da estrutura que nomeia (cuboide,
marcos da m18, encéfalo, bexiga); **em 2026-11-20 o app passou a pôr o selo FORA da região
e do ponto, sem pisar na área de toque dos outros alvos (decisões E11 a E13 do lote 2A, medido
nos 89 itens das 40 unidades, em [lote-2A](evidence/2026-11-19-figuras/lote-2A.md)); ainda
sobra selo sobre a estrutura de OUTRO ponto de rotular (o app não recebe a caixa do alvo), e a
exceção provisória da coluna precisa ser revista no simulador**; o corpo inteiro fica pequeno no quadro 4:3 (esqueleto, sistema
nervoso, circulação). Os roteiros `m18-aula-05` e `m25-aula-04` reprovam no "Continuar"
depois do passo de rotular: é o defeito conhecido do roteiro (a rolagem acha os pontos
sob o cabeçalho fixo), e as figuras saíram certas antes disso. **Fase 2, feita em 2026-11-20 e 21 (medido em 2026-11-21): 22 cenas isométricas do kit** `scripts/content/figuras/kit/` (equipamento e pessoas, geometria da skill `anatomy`, MIT, arte própria do projeto) entraram nos lotes 2A, 2B, 2C e 2D, para as unidades m17, m19, m21, m25, m26, m27, m30, m31 e m32. Cada lote teve integração, revisão independente por IA, correções e gate; as 22 foram vistas no simulador de iPhone em 2026-11-20 e 21 ([fase-2](evidence/2026-11-19-figuras/fase-2.md), [2A](evidence/2026-11-19-figuras/lote-2A.md), [2B](evidence/2026-11-19-figuras/lote-2B.md), [2CD](evidence/2026-11-19-figuras/lote-2CD.md)). **O app mudou: o selo do número fica fora do objeto e fora da área de toque dos outros alvos, e o ponto de rotular tem 12 pt com o número num selo ao lado** (vale para todas as figuras, não só as 22; decisões R14 e R15 do controlador). A pessoa do kit é módulo único (`kit/pessoa.mjs`). **Fase 5 sem trocas:** a busca de imagem real achou 3 de 13 e nenhuma serviu à aula (rótulos impressos, forma pintada sobre arte de acervo, esquema que a imagem real não tem) ([fase-5](evidence/2026-11-19-figuras/fase-5.md)). **Fases 3 e 4 liberadas pelo dono em 2026-11-21 ("Sim, produza" e "Aceito a ISC") e feitas** (ver acima). Gate mais recente, em 2026-11-21 depois das correções do 2CD, Node 20.20.2: 297 suítes, 4.584 testes, saída 0; as 45 figuras importadas somam 4.132.420 bytes, contra o teto de 8.116.109. **Não visto: Android, aparelho físico e VoiceOver.** Os roteiros Maestro versionados `m25-aula-05` e `m17-aula-02` (2B) e quatro do 2CD reprovam no passo de classificar ou na rolagem; as capturas saíram de cópias fora do repositório. A revisão final da branch inteira está em curso (`evidence/2026-11-19-figuras/revisoes/final.md`). **Quem continua esta frente começa pelo [plano de continuidade](superpowers/plans/2026-11-20-figuras-continuidade.md)**, atualizado em 2026-11-21, e pelo [adendo da ADR](adr/ADR-2026-11-19-figuras-por-tipo.md) com as decisões que o controlador tomou por delegação do dono. A pessoa do kit e os selos foram aprovados em 2026-11-24. Continuam com o dono a ratificação da fase 5 sem trocas, o merge da pilha de PRs e a retomada dos lotes 5 e 6 da fase C. **Correção do selo, 2026-11-21 (revoga a E13):** o selo numerado de tocar e de caça ao risco e o selo do número de rotular deixaram de receber toque (`pointerEvents="none"`), porque, na M18.01 `i3`, o selo do quadril esquerdo cobria 85% do quadril direito e quem errava o lado acertava ao tocar nele; a área de toque dos alvos e a posição dos selos não mudaram ([correção](evidence/2026-11-19-figuras/correcao-final.md)).

**Fechamento das figuras (2026-11-24).** Launcher Android, rolagem da classificação e botão de ordenação corrigidos no Maestro. M23.02 (colar), M24.04 (rotulagem da pelve) e M25.05 (classificação e cena do leito) exercitadas no RadiantPlay e no Radiant F7. O diafragma foi medido em três gravações Android e os bundles Hermes foram reexportados. M28.01 i2 e M28.06 i4 ganharam prévias individuais. Anderson aprovou os selos e a figura humana atuais em 2026-11-24. A M29.03 permaneceu lado a lado e passou no RadiantPlay. A M29.04 foi empilhada e validada em RadiantPlay e Radiant F7 com o alvo correto, o distrator e o avanço. Anderson aprovou manter o detector em esquema na M23.03 e na M32.04 e manter o padrão de teste em esquema na M22.03. A M29.05 e a M29.06 usam as comparações aprovadas de artefatos de RM. Os acertos e os erros testados passaram no RadiantPlay e no Radiant F7, no conteúdo de `2a45f960`. A bateria Android confirmou 70 figuras em 108 usos de 77 aulas, com evidência por passo. Os bundles Hermes finais foram reexportados e medidos na mesma árvore. [Inventário e retestes](evidence/2026-11-19-figuras/orcamento.md#11-bateria-final-de-figuras-e-bundle-2026-11-24). [Provas nativas e medições](evidence/2026-11-19-figuras/orcamento.md#9-medição-na-árvore-reconciliada-2026-11-24) · [Prévias do abdome](evidence/2026-11-19-figuras/revisoes/imagens-vps.md#3-achados).

**Piloto de artefato de objeto (2026-11-23, branch `claude/figuras-fase-1`).** A M23.02 usa uma radiografia real de tórax para localizar a marca do colar; botão, trança e eletrodo continuam nos exercícios textuais e no conceito. Em 2026-11-24, Anderson aprovou a mesma radiografia para a ficha de rejeição na M23.06, com o botão no exercício de classificação textual. O toque no colar e a conclusão da aula passaram no Radiant F7 e no RadiantPlay. [Evidência e crédito](evidence/2026-11-19-figuras/imagens-reais.md#piloto-de-artefato-de-objeto-2026-11-23).

**Reconciliação da frente de figuras (2026-11-24).** A base `fc298957` e o commit `a433f4a2`, que já é ancestral do piloto, têm a mesma árvore. O commit de reconciliação `52e9c468` preserva o código e os conteúdos validados em `120587fc`. A PR #97 está em rascunho e ficou sem conflitos. Loop 15/15, Radiant App Quality e Content Scripts passaram em `52e9c468` e no commit de automação e evidências `8d82ed3c`. [Plano e prova](superpowers/plans/2026-11-20-figuras-continuidade.md#p0--destravar-a-pr-97).

**Decisão aberta para o dono, medida em 2026-11-19:** com 310 aulas concluídas, o
armazenamento da revisão espaçada fica em 1,64 MiB no caso comum, abaixo do teto de
1,9 MiB medido no emulador Android, mas passa do teto se todas as conferências forem
reprovadas uma vez (1,98 MiB). A régua da múltipla escolha afasta o pior caso de
conteúdo; o resto depende de mudar o armazenamento
([medição](evidence/2026-11-19-formatos/medicao-revisao-espacada.md)).

**As fases C, D e E não começaram.** O inventário das metas mede hoje 24 unidades, 157
aulas, 77,4% dos passos em texto ou formato antigo, 1 aula com passo visual e 17
unidades abaixo de quatro famílias.

```bash
for f in content-manifest/rtg-2026/aulas/*.json; do node scripts/content/rtg-lesson-lint.mjs "$f"; done
uv run python docs/evidence/2026-11-18-base-internacional/compara-identidade.py origin/main
node scripts/content/rtg-inventory.mjs
cd radiant-app && EXPO_NO_DOTENV=1 npm run quality   # Node 20
```

## Atualização 1.6 — na `main`, com build no EAS (medido em 2026-11-16)

A `main` tem as oito frentes da 1.6, mescladas em 2026-11-15 pelo controlador,
por ordem do dono ([ADR](adr/ADR-2026-11-13-delegacao-da-atualizacao-1-6.md)).
O CI (`quality` e `content`) passou verde depois de cada merge. **A 1.6.0 (18) foi aprovada pela
Apple em 2026-11-18; nada da 1.6 foi visto em aparelho.**

| Frente | PR | O que é | Chave | Decisão e evidência |
| --- | --- | --- | --- | --- |
| F1, trilha ampliada | #74 | M15, M16, S-OD e S-US: 25 aulas. A trilha tem 24 unidades e 157 aulas. Unidade inserida no meio não tira acesso de quem já avançou | nenhuma | [plano](plans/2026-11-13-rtg-2026-expansao-pela-ementa.md), [evidência](evidence/2026-11-13-rtg-2026-expansao/) |
| F2, formatos de interação | #71 | `cloze`, `true-false`, `categorize` e `multi-select`; M01 a M03 convertidas | nenhuma | [ADR](adr/ADR-2026-11-13-familias-de-interacao-da-1-6.md), [evidência](evidence/2026-11-13-f2-formatos/README.md) |
| F7, personagens | #73, pelo merge da #78 | elenco de cinco com um padrão único de expressões | nenhuma | [bíblia](design/2026-11-13-biblia-de-personagens.md), [evidência](evidence/2026-11-13-f7-personagens/) |
| F3, sons e microinterações | #78 | retorno rico da aula; 11 arquivos de som | `ENABLE_RICH_FEEDBACK` | [ADR](adr/ADR-2026-11-15-retorno-rico-da-aula.md), [evidência](evidence/2026-11-15-f3-sons/) |
| F4, liga semanal | #72 | placar recorrente `radiant.liga.semanal.xp` no Game Center, rota `/league` | `ENABLE_LEAGUE` | [ADR](adr/ADR-2026-11-13-liga-semanal-no-game-center.md), [evidência](evidence/2026-11-13-f4-liga-semanal.md), [runbook](runbooks/2026-11-13-liga-game-center.md) |
| F5, widgets do iOS | #77 | dois widgets, alvo `RadiantHomeWidgets`, iOS 17 ou mais novo | `ENABLE_WIDGETS` | [ADR](adr/ADR-2026-11-15-widgets-ios.md), [evidência](evidence/2026-11-15-f5-widgets/README.md), [runbook](runbooks/2026-11-15-widgets-ios.md) |
| F6, lembrete e decorações | #75 | lembrete personalizado e 11 decorações do perfil, rota `/decoracoes` | `ENABLE_PERSONALIZED_NOTIFICATIONS` e `ENABLE_DECORATIONS` | [ADR](adr/ADR-2026-11-15-notificacoes-personalizadas-e-decoracoes.md), [evidência](evidence/2026-11-15-f6-notificacoes-decoracoes/README.md) |
| F8, convites de assinatura | #76 | convite na folha sem vidas e na comemoração de unidade; funil só no aparelho | `ENABLE_CONVERSION_PROMPTS` | [ADR](adr/ADR-2026-11-15-convites-de-assinatura.md), [evidência](evidence/2026-11-15-f8-conversao/README.md) |

O estado de cada frente medido na própria branch, antes do merge, está no fim do
[histórico](archive/STATUS_historico.md).

**Build 1.6.0 (17), medido em 2026-11-17:** a versão no repositório é `1.6.0`,
e o perfil `production` do `radiant-app/eas.json` liga as seis chaves da 1.6,
por decisão do dono em 2026-11-15. A build de produção do iOS compilou no EAS a
partir de `32b2db94`, a `main` com o refinamento visual, e terminou às 11:52 UTC;
o envio do EAS ao App Store Connect consta como concluído (`eas submit:list`).
A build 16, de `e8e3a0e`, é anterior ao refinamento. **Não conferido:** o fim do
processamento pela Apple e a build 17 aparecendo no TestFlight.

**Build 1.6.0 (18), medido em 2026-11-17, 15:20 UTC:** disparada pelo agente por ordem
do dono a partir de `abd9c7f8`, a `main` com o texto novo da apresentação; em compilação
no EAS, com o envio ao App Store Connect agendado. **Não conferido:** o fim da
compilação e do envio. A lista do que falta em cada loja está em
[store/2026-11-17-preparo-envio-1-6.md](store/2026-11-17-preparo-envio-1-6.md).

**1.6.0 (18) enviada à revisão da Apple em 2026-11-18, às 15:43 UTC**, pelo agente, por
ordem do dono ("Sim, enviar"). Envio `87cd4e73`, com dois itens: a versão iOS 1.6.0
(build 18) e o placar `radiant.liga.semanal.xp`. **Aprovada no mesmo
dia**, cerca de três horas depois, com os dois itens aceitos. Lançamento configurado
para acontecer automaticamente depois da aprovação, para todos os usuários de uma vez;
**a chegada à loja não foi confirmada** (a consulta pública ainda devolvia a 1.5.0).

- Na versão: texto promocional, descrição, novidades, keywords e notas do revisor da
  1.6; Game Center ligado; seis capturas novas no conjunto de iPhone de tela grande
  (6,5"), no lugar das antigas, que seguem na Biblioteca de Ativos.
- **Decisões destes dias** (sequência parada em 0, relevo, texto da apresentação,
  envio e lançamento automático, Play com o aviso de retrato):
  [ADR](adr/ADR-2026-11-18-envio-da-1-6-e-decisoes-do-refinamento.md).
- **Não feito antes do envio:** ver a build 18 em aparelho, compra em sandbox e a
  troca da imagem de abertura. A captura de revisão da assinatura não foi subida: as
  assinaturas não mudaram.
- A Apple teve interrupção no App Store Connect em 2026-11-17 (a página da versão
  derrubava a sessão com 401 na lista de territórios); voltou no dia seguinte.
- **Android:** build de produção 1.6.0 (código 7) concluída no EAS em 2026-11-17, a
  partir de `abd9c7f8`, e **enviada à revisão do teste fechado do Play em 2026-11-18**.
  O `.aab` (124 MB) foi arrastado pelo dono no console, porque a chave de envio não
  está na máquina; o resto foi feito pelo agente no navegador interno. A verificação
  pré-envio apontou que o manifesto exige `android.hardware.screen.portrait`, o que
  tira 17 aparelhos da compatibilidade; o dono mandou enviar assim, e o problema foi
  dispensado com "Vou resolver esse problema em breve". **Corrigir na build que for à
  produção.** Faltam 7 testadores para o relógio de 14 dias começar.

**A build 17 não tem o texto novo da apresentação inicial.** Ela mostra "Conteúdo em
preparação." a todo aluno novo, frase que ficou na tela desde a retirada do currículo
antigo (`30c95b0e`). O dono aprovou, em 2026-11-17, o texto "Aqui você treina o dia a
dia do tecnólogo em radiologia: aulas curtas, situações de sala e revisão no tempo
certo.", trocado em `WelcomeFlowScreen.tsx` depois da build. **Pede build nova antes
do envio à revisão.**

**Feito na Apple pelo dono em 2026-11-16, com o agente conferindo pela página:**
o App Group `group.com.ascendcreative.radiant.widgets`, ligado aos App IDs
`com.ascendcreative.radiant` e `com.ascendcreative.radiant.widgets`; e o placar
recorrente `radiant.liga.semanal.xp` (início 2026-11-23 00:00 UTC, 7 dias,
melhor pontuação, decrescente, pt-BR com sufixo " XP").

**Política de privacidade:** a seção 4.3 (Game Center) está no repositório e na
página pública desde 2026-11-16; a URL
`https://saudediagnostica.com/radiant/privacidade/` responde 200 com o SHA-256
do arquivo do repositório (`b13f9d48…`). A página de suporte no ar continua a de
2026-07-29.

**Política de privacidade, 2026-12-19:** passou a descrever o Backup no iCloud
opcional (CloudKit, banco privado da conta do usuário), que o app tem e a página
não citava. Texto aprovado pelo dono e publicado no mesmo dia por SSH, com
ordem dele; a URL responde 200, sem redirecionar, com o SHA-256 do repositório
(`9f04d312…`). A versão anterior ficou no servidor como
`index.html.bak-2026-12-19`, na mesma pasta. As páginas de suporte e as duas em
inglês não mudaram.

**Falta, do dono:** ver a build no aparelho pelo TestFlight; conferir a compra
em sandbox com os convites ligados; criar a versão 1.6.0 no App Store Connect e
**adicionar o placar a ela** antes do envio; as novidades e a descrição da loja;
e as mudanças que ele quer fazer antes da revisão (pedido de 2026-11-16).

**Não visto, em nenhuma frente:** as 25 aulas novas no simulador, o placar real,
a entrega de uma notificação, a compra em sandbox, o widget na tela inicial,
VoiceOver, aparelho físico e Android. Ninguém ouviu os sons novos. O conteúdo
das aulas foi revisado só por IA.

**Aberto:** a fala em voz alta dos diálogos (pede módulo nativo novo); a rota
legada `/quiz`, que paga XP de nível sem as travas das outras rotas; fixar `TZ`
nos testes de data; e as quatro decisões de produto listadas na ADR da F6.

```bash
git log --oneline --merges -12 origin/main
cd radiant-app && npx eas build:list --platform ios --limit 1 --non-interactive
```

## Refinamento visual antes da 1.6 (medido em 2026-11-17)

O dono pediu, em 2026-11-16, um refinamento visual do app inteiro antes de a 1.6
ir para a loja, e escolheu o caminho mais amplo. A identidade Medalhão não muda.
**Está na `main` desde 2026-11-17** (PR #84, merge `32b2db94`, feito pelo agente por
ordem do dono, com o CI verde), e a build 1.6.0 (17) já o contém.

- **Desenho e plano:** [spec](superpowers/specs/2026-11-16-refinamento-visual-1-6-design.md)
  e [plano de 11 tarefas](plans/2026-11-16-refinamento-visual-1-6.md). A spec traz
  uma seção com o que a execução fez diferente do desenho aprovado.
- **O que entrou:** folha de retorno fixa no rodapé da aula, alternativa e ficha com
  relevo, marcas desenhadas, classificar em grupos, passo de ensino em blocos,
  recompensa e unidade concluída no padrão do resumo, missões com peça e
  recompensa, perfil enxuto, assinatura com cartões de plano, botão desabilitado
  legível, e a guarda `style-literal-contract` no `quality`.
- **Como foi medido:** 18 runs do Loop validados, cada um com os 15 validadores passando (outros 2 foram fechados sem validar, só para ampliar o escopo declarado); suíte em
  284 suítes e 3.841 testes segundo os implementadores (Node 20.20.2, árvore da
  branch, não remedido em worktree limpa); revisão independente por tarefa e uma
  revisão final da branch; prova em simulador iOS em tamanho normal.
  [Evidência e limites](evidence/2026-11-refinamento/README.md).
- **Não provado:** Android, texto no tamanho máximo, leitor de tela, roteiros do
  Maestro, liga com dados e compra real.
- **Depende do dono:**
  - subir ao App Store Connect as capturas de iPhone refeitas em 2026-11-17
    ([6,7"](store/assets/screenshots-ios-67/) e [6,5"](store/assets/screenshots-ios-65/));
  - subir ao App Store Connect a captura de revisão da assinatura refeita em
    2026-11-17 ([arquivo](store/assets/assinatura-revisao.png)); a que está lá mostra o
    desenho antigo;
  - subir ao Play Console as seis capturas refeitas em 2026-11-17
    ([pasta](store/assets/screenshots/));
  - a imagem de abertura, que continua com o Pixel antigo;
  - o quiz antigo (rota `/quiz`, sem entrada dentro do app) continua sem relevo,
    por decisão do dono em 2026-11-17.
- **Decisões do dono em 2026-11-17, entregues na mesma branch:** ordenar, parear,
  comparação e o cartão de revisão usam a peça com relevo da aula (a comparação
  perdeu a etiqueta "Selecionada" e ficou com a marca desenhada); e a sequência
  parada mostra 0 no topo e no perfil, pela mesma regra do widget
  (`standingStreakDays`). Suíte em 284 suítes e 3.855 testes (Node 20.20.2,
  `jest --runInBand`, árvore da branch). Ordenar, parear, comparação e o contador
  em 0 foram vistos em simulador iOS no commit `3c8a4369`, sem defeito; **o cartão
  de revisão não foi visto**, porque o simulador não tinha item de revisão.
  [Evidência](evidence/2026-11-refinamento/tarefa-13-decisoes-em-aberto.md).
- **Pendências menores, fechadas em 2026-11-17 a pedido do dono:** a resposta do
  verdadeiro ou falso sem "dose.: certo"; a `HomeScreen` antiga com a sequência que
  vale hoje; a guarda `style-literal-contract` acusando `...typography.label` fora
  dos usos julgados; um só helper de relevo (`pieceRelief`) para alternativa, ficha,
  cartão de plano e item de ordenar. Suíte em 284 suítes e 3.856 testes (Node
  20.20.2, `jest --runInBand`, árvore da branch). A pasta de trabalho
  `.superpowers/sdd/…` continua no disco: a PR não foi mesclada.
  [Evidência](evidence/2026-11-refinamento/tarefa-14-pendencias-menores.md).

## Trilha ampla e engajamento — delegação de 2026-11-05

**Medido em 2026-11-07, às 16:45 (America/Bahia),** na branch
`claude/conteudo-reinicio-tecnologo`, que contém o Medalhão inteiro da PR #66 mais o
conteúdo. Nada disto está na `main` nem na loja, e nenhuma build saiu. O dono delegou
ao Claude as decisões de construção e autorizou o conteúdo por pesquisa em fontes
gratuitas ([ADR](adr/ADR-2026-11-05-delegacao-de-decisao-e-producao-ampla.md));
a execução segue o [plano](plans/2026-11-05-radiant-trilha-ampla-e-engajamento.md).
**Quem continua começa pelo
[prompt de continuidade](superpowers/handoffs/2026-11-06-trilha-ampla-prompt-de-continuidade.md).**

- **Trilha completa no conteúdo:** 20 unidades, 132 aulas, 660 interações e 264 itens
  de conferência: 84 aulas no núcleo (M01 a M14) e 48 nos seis ramos (TC, RM,
  mamografia e densitometria, medicina nuclear, radioterapia e intervencionista). A
  contagem bate lida dos JSON e dos lotes gerados. Tudo escrito como dado em `content-manifest/rtg-2026/aulas/`
  e geradas por `scripts/content/build-rtg-batches.mjs`. Cada unidade tem parecer de
  revisor independente em
  [`evidence/2026-11-06-rtg-2026-revisao/`](evidence/2026-11-06-rtg-2026-revisao/README.md).
  **A revisão é por IA; nenhuma pessoa da área leu o conteúdo.**
- **Aula:** cena de diálogo com elenco (Pixel, Lia, Caio, Duda, paciente), pontos-chave,
  pista, cinco interações (múltipla escolha, caso com decisão, ordenação e
  associação), retorno animado com o Pixel, combo, aviso de vida, confete e três sons
  sintetizados ([evidência](evidence/2026-11-06-trilha-ampla-experiencia.md)).
- **Metas:** níveis por XP, três missões por dia, proteção de sequência, celebração de
  unidade, e os itens de recuperação entram na fila de revisão depois de uma
  conferência reprovada ([evidência](evidence/2026-11-06-trilha-ampla-metas.md)).
  **Defeito antigo consertado:** a sequência usava a data em UTC e, no fuso do Brasil,
  nunca passava de 1.
- **Motor:** contrato editorial com a extensão `wide`
  ([evidência](evidence/2026-11-06-trilha-ampla-motor.md),
  [pipeline](CONTENT_PIPELINE.md)).
- **Imagens, piloto em M08.01:** duas radiografias CC0 do Wikimedia Commons, numa
  comparação entre PA e perfil, com a tela "Créditos das imagens" nos Ajustes. A meta
  era de 6 a 10, e só duas passaram nas regras. Não serve a leitor de tela, e o toque em
  região segue recusado pelo contrato, porque nenhuma página descreve marcos da imagem
  ([parecer](evidence/2026-11-06-rtg-2026-revisao/m08.md)).
- **Gate:** `EXPO_NO_DOTENV=1 npm run quality` no Node 20 deu exit 0 em 2026-11-07, com
  **234 suítes e 3074 testes**, e o `loop validate` passou. É medição local,
  com os arquivos da entrega na árvore. **CI na PR em rascunho [#69](https://github.com/andersonsmelo/Radiant/pull/69), em 2026-11-06 às 09:20:** `quality` passou; `content` reprovou em `concepts-reader.test.py`, que exigia ao menos um conceito e o índice está vazio desde a retirada de 2026-11-02. A falha era anterior a esta entrega e nunca tinha aparecido, porque a branch não tinha PR. O teste passou a seguir o índice, e **no commit `2bf480f` os dois jobs passaram** (medido às 09:45). Remede com `gh pr checks 69`. O que foi feito está no [relatório de 2026-11-06](superpowers/handoffs/2026-11-06-trilha-ampla-relatorio.md).
- **Visto no simulador `E262D4C1`** (Debug, 2026-11-07, commit `f85a68f` para M01 e
  árvore do `f151b06` para as imagens): a unidade M01 inteira, com resumo, confete,
  combo, conferência reprovada e aprovada, celebração de unidade, nível e missões, mais a
  comparação com imagem e os créditos. Os sons foram medidos pelo log
  ([prova](evidence/2026-11-06-trilha-ampla-simulador/README.md)). Cinco das seis aulas
  de M01 foram jogadas por roteiro do Maestro, sem leitura de cada tela.
- **Achados da prova, medido em 2026-11-11:** os oito estão corrigidos e foram vistos no
  simulador. O último par da associação e "Resposta certa" (commit `361dfd7`) foram
  conferidos na tela em 2026-11-10. A ponta do balão da conquista cobria o "p" de
  "passo": confirmada e corrigida em 2026-11-11 em `SpeechBubble.tsx`, com teste visto
  falhando antes ([prova](evidence/2026-11-06-trilha-ampla-simulador/README.md)).
- **Amostra no simulador, medido em 2026-11-11:** a primeira aula e a primeira
  avaliação de cada uma das 20 unidades, 40 roteiros do Maestro com o gabarito do lote,
  passaram todos. Nenhuma falha foi do app. As outras 112 aulas e 112 avaliações **não
  foram abertas na tela**: só passaram pelo verificador, pelo contrato e pelo gerador
  ([prova](evidence/2026-11-06-trilha-ampla-simulador/README.md)).
- **Versão 1.5.0 na branch, desde 2026-11-11, com o ok do dono:** `app.json`,
  `package.json` e as duas raízes do `package-lock.json`, como exige
  `appVersion.contract.test.ts`. O número de build continua no EAS
  (`appVersionSource: remote`), e o runtime segue a impressão digital, não a
  versão. A loja continua na `1.4.0`.
- **Build `1.5.0 (14)` enviada ao TestFlight em 2026-11-11, com o ok do dono:** EAS
  `c6997237`, perfil `production`, compilada do `6c11140` (ponta da branch da PR #69,
  **antes do merge**, com o CI verde nas 3 verificações). O envio EAS `0a097030` constava
  como terminado às 10h53 (America/Bahia). Saiu de uma worktree limpa em `../Radiant-release`: na
  worktree da trilha, o EAS recusou subir porque `Conteúdo` no disco e `conteúdo` no
  git divergem nos `excerpts.json` e `pages.json` locais. **Não verificado:** o
  processamento da Apple, a instalação pelo TestFlight e o app no aparelho. A Apple
  processou a build ("VALID"), e ela foi enviada à revisão em 2026-11-11 (veja a tabela de
  produção).
- **Auditoria de 2026-11-10:** 17 dos 20 achados corrigidos e o 19 e o 20 em parte,
  cada correção com teste, menos o SQL da API, que foi rodado contra um Postgres 16
  local. A auditoria errou em dois: `curriculum-v3` está em uso (o catálogo chama a migração dele e a rota
  `licao-hibrida` usa `hybrid-l1`), e `paywall/` estava ligado à telemetria, aos scripts
  de war room e à tela de depuração; saiu inteiro com eles em `41c58d0`. Ficam a tabela
  `user_profiles` e `hooks/` e `constants/theme.ts`, que estão fora do `writePolicy`
  ([auditoria](evidence/2026-11-10-auditoria.md)).
- **Prazo de QA visual de 2026-11-30:** resolvido na PR #69 (commit `6b13074`). A
  simulação para 2026-12-01 dá 0 regressões. A `main` continua com os registros até o
  merge.
- **Não verificado:** as outras 19 unidades no simulador, retomada no meio da aula,
  texto ampliado, VoiceOver, TalkBack, Android, aparelho físico e build de Release. Os
  sons não foram ouvidos. Tamanho do bundle e tempo de abertura da Estude com 20 trilhas
  não foram medidos.
- **Falta:** decidir os achados abertos e a ampliação das imagens; PR [#69](https://github.com/andersonsmelo/Radiant/pull/69) segue em rascunho.
- **Do dono:** merge, build, loja e texto de loja. O app e a loja não podem dizer
  "revisado por especialista".

```bash
ls content-manifest/rtg-2026/aulas | wc -l                     # 14 em 2026-11-06
node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/*.json
node scripts/content/build-rtg-batches.mjs --check > /dev/null; echo $?   # 0
```

## A 1.4 publicada

**A `1.4.0 (12)`, compilada do `221e2ec`, foi aprovada e liberada no
App Store Connect em 2026-10-12, às 08:47 (America/Bahia), para o Brasil.**
O console passou de "Liberação do desenvolvedor pendente" para
"Pronto para distribuição". A liberação foi autorizada pelo dono nesta
conversa e executada pelo agente. Os quatro itens da submissão `a5e5a094`
foram aprovados: versão, mensal, anual e grupo "Radiant Ilimitado".

A página pública da App Store brasileira já mostra **`1.4.0` às 08:50** de
2026-10-12, com mensal de R$ 19,90 e anual de R$ 149,90. A consulta pública
por `lookup` ainda devolvia `1.3.1` às 08:47, antes dessa propagação.
As novidades da build liberada incluem vidas, assinatura StoreKit, backup no
iCloud e sons nas lições. O currículo V3 continua fora do app do aluno.
[Evidência da liberação](evidence/2026-10-12-radiant-liberacao-1-4-0.md).

**Onde se lê o estado da revisão:** no App Store Connect, em Distribuição →
Revisão de apps, que é a fonte autoritativa. O e-mail é só aviso: vai para o
Outlook do contato da ficha, e o da reprovação de 2026-10-10 **caiu na pasta
Lixo**, não na Caixa de Entrada. "Nenhum e-mail" não prova que nada aconteceu.
Em 2026-10-10 e 2026-10-11, o App Store Connect foi lido pelo navegador
interno do Claude, com o login feito pelo dono, e a API interna da página
(`/iris/v1/...`, só leitura) deu o estado exato dos envios e dos itens.

```bash
git fetch origin && git rev-list --count v1.3.1..origin/main
```

**Validações e liberação da 1.4** — detalhe e dono de cada item na
[`FILA.md`](FILA.md#prioridade--a-14-desenhada-em-2026-09-14):

1. **Dono:** StoreKit no aparelho. **Em 2026-09-24, o build `development`
   compilou o Swift e abriu num iPhone com iOS 27.2.** No sandbox passaram:
   - preços, com R$ 19,90 e R$ 149,90;
   - compra mensal e, em 2026-09-25, compra anual;
   - renovação acelerada e expiração;
   - reinstalação.

   Falta, pela [ADR de 2026-09-25, às 21:20](adr/ADR-2026-09-25-storekit-gerenciar-ask-to-buy-e-cancelamento.md):
   - ✅ **cancelamento: feito em 2026-09-27**, pela folha da Apple dentro do
     app, no iPhone com iOS 27.2 e na build `c4eeeb44`. A tela passou a
     "Cancelada" sozinha, e a folha também resolve a troca de plano. O preço
     que acompanha a troca de loja **não pôde ser reproduzido** no aparelho,
     porque sem a conta de sandbox os preços ficaram em R$
     ([evidência](../radiant-app/docs/evidence/2026-09-27-storekit-gerenciar-iphone.md));
   - ✅ **Ask to Buy: feito em 2026-09-27 pelo agente**, no StoreKit Testing
     do Xcode, num simulador iOS 26.5, com um `.storekit` local versionado em
     `radiant-app/modules/radiant-storekit/testing/`. O módulo Swift funciona
     ali. Pendente, recusado e aprovado foram vistos, e o aprovado chegou por
     `Transaction.updates` e virou ∞ sem reabrir o app. A tela da assinatura,
     se estivesse aberta, não atualizava com a aprovação, e o conserto entrou
     no mesmo run ([evidência](../radiant-app/docs/evidence/2026-09-27-ask-to-buy-storekit-testing.md));
   - ✅ **VoiceOver: encerrado pelo dono em 2026-09-27**, que assumiu a
     responsabilidade antes do reforço, da tela de aprovação e do HUD em
     recarga ([evidência](../radiant-app/docs/evidence/2026-09-27-voiceover-iphone.md)). Anúncios, ordem e estado das alternativas
     estão certos, e o HUD não lê número duplicado. **Achado:** a perda de vida
     não era anunciada ao leitor de tela. **Consertado na lição em
     2026-09-28:** o anúncio passou a dizer "Você perdeu uma vida; restam N."
     ou "Você perdeu sua última vida.", e o assinante não ouve nada sobre vidas
     ([relatório](superpowers/handoffs/2026-09-27-radiant-anuncio-perda-de-vida-relatorio.md)).
     **O checkpoint ficou fora.** Em 2026-09-28, o dono decidiu que saem os
     checkpoints de botão, que não cobram vida, e ficam as 5 avaliações da V2
     ([ADR](adr/ADR-2026-09-28-checkpoints-de-botao-saem-da-trilha.md)).
     **Nelas, o anúncio entrou em 2026-10-09** (FILA, 35), com a mesma frase,
     agora numa função compartilhada pelas duas telas
     ([relatório](superpowers/handoffs/2026-10-09-radiant-anuncio-perda-de-vida-avaliacao-relatorio.md)).

   O modo avião e o reembolso saíram do roteiro no aparelho
   ([ADR de 2026-09-24](adr/ADR-2026-09-24-storekit-roteiro-no-aparelho.md),
   [ADR de 2026-09-25](adr/ADR-2026-09-25-defeito-1-reembolso-e-renovacao-desconhecida.md),
   [evidência](../radiant-app/docs/evidence/2026-09-24-storekit-development-iphone.md)).
   A renovação desconhecida passou a mostrar "Ativa · acesso até DD/MM/AAAA",
   corrigida em 2026-09-25 e **na `main` desde a mesma data**
   ([PR #37](https://github.com/andersonsmelo/Radiant/pull/37), merge
   `e992686`), com o gate em 151 suítes / 1434 testes
   ([relatório](superpowers/handoffs/2026-09-25-radiant-renovacao-desconhecida-relatorio.md)).
2. **Agente:** E2E dos três caminhos dourados — **os três estão `passed` no
   simulador iOS 26.5 desde 2026-09-25.** O dia 2 do caminho 2 rodou às 13:20,
   com relógio real
   ([evidência](../radiant-app/docs/evidence/2026-09-24-e2e-caminhos-dourados-1-4.md)).
   Android e aparelho físico não foram executados. O E2E expôs três defeitos
   do app ([FILA](FILA.md), item 4 da Task 8):
   - **os defeitos 2 e 3** foram corrigidos e **estão na `main`** desde
     2026-09-25 (PR #34, com o CI verde);
   - **o defeito 1** foi corrigido em 2026-09-25, pela opção A da
     [ADR](adr/ADR-2026-09-25-defeito-1-reembolso-e-renovacao-desconhecida.md),
     e **está na `main`** desde a mesma data
     ([PR #36](https://github.com/andersonsmelo/Radiant/pull/36), merge
     `cab01c0`). Foi visto na tela, e o gate deu 151 suítes / 1430 testes
     ([relatório](superpowers/handoffs/2026-09-25-radiant-defeito-1-relatorio.md)).
     **Desde 2026-10-09, o caminho 3 afirma esse estado** (FILA, 16): a L1
     concluída e o cabeçalho em "1 de N" depois da folha. No simulador, ele
     reprovou com o defeito reinjetado e passou sem ele
     ([evidência](../radiant-app/docs/evidence/2026-10-09-e2e-caminho-3-estado-da-l1.md)).
3. ✅ **Bump para `1.4.0`: feito em 2026-09-28 pelo agente**, com o ok do
   dono, no `feat/d4-decisoes-de-revisao`. A versão está no `app.json`, no
   `package.json` e nas duas raízes do `package-lock.json`, e uma guarda
   (`src/config/appVersion.contract.test.ts`) exige que os quatro concordem.
   O número de build fica com o EAS (`appVersionSource: remote`), e a
   `runtimeVersion` passa a `1.4.0`
   ([relatório](superpowers/handoffs/2026-09-28-radiant-bump-1-4-0-relatorio.md)).
   ✅ **Sons e vibração na lição do aluno: ligados em 2026-09-28 pelo agente,
   por decisão do dono** ([ADR](adr/ADR-2026-09-28-sons-na-licao-da-1-4.md)).
   Antes, os sons existiam só no piloto do V3, e a 1.4 sairia muda. O card
   "Sons e vibração" passou a aparecer no Perfil de produção. **O dono ouviu
   no iPhone**, e tudo funcionou, menos o som do coração, que o log mediu
   começando 2 ms depois do erro. **O som e a vibração do coração saíram da
   lição** por decisão do dono, e voltam com a animação em primeiro plano
   (FILA, 26)
   ([relatório](superpowers/handoffs/2026-09-28-radiant-sons-na-licao-relatorio.md)).
4. ✅ **Aprovação e liberação: confirmadas em 2026-10-12, às 08:47
   (America/Bahia).** A `1.4.0 (12)`, compilada de `221e2ec`, e os dois
   produtos e o grupo da assinatura foram aprovados na submissão `a5e5a094`.
   Com autorização do dono, o agente liberou a versão para o Brasil, e o
   App Store Connect passou a "Pronto para distribuição". A página pública
   brasileira já mostra `1.4.0` às 08:50; publicação pública confirmada
   ([evidência](evidence/2026-10-12-radiant-liberacao-1-4-0.md)).

Já fechado para a 1.4 (2026-09-23): acordo de apps pagos **Ativo** no App Store
Connect, com banco e formulários fiscais ativos; Ask to Buy decidido e
implementado.

## Risco de build — iOS 27 (medido em 2026-09-23)

**Compilado com o Xcode 27 (SDK do iOS 27), o app fecha na abertura no iOS 27.**
O iOS 27 exige o ciclo de vida por cenas (`UIScene`), e o `AppDelegate` do Expo
54 / RN 0.81 não o adota: o processo para em
`_UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption` (SIGTRAP). No iOS
26.5 é só aviso. O app publicado não é afetado, porque foi compilado com um SDK
anterior.

**O EAS compila com o Xcode 26** (medido em 2026-09-24). Até essa data o
`eas.json` não fixava imagem e valia o padrão do SDK 54,
`macos-sequoia-15.6-xcode-26.0`, a imagem de onde saiu a build de produção da
1.3.1, com o `iPhoneOS26.0.sdk`. Desde 2026-09-24 essa mesma imagem está
fixada nos perfis (abaixo). Então o risco é **local**:
só esta máquina, que tem apenas o Xcode 27, produz o binário que fecha. O prazo
real é **abril de 2027**, quando a Apple passa a exigir o SDK do iOS 27 em todo
envio. O SDK 54 não tem suporte oficial a `UIScene`: a Expo o trouxe no SDK 58 e
como opção no 57.0.23. **Decidido pelo dono em 2026-09-24**
([ADR](adr/ADR-2026-09-24-ios27-imagem-xcode-26.md)):
- os perfis de iOS do `eas.json` fixam `macos-sequoia-15.6-xcode-26.2` desde 2026-12-17 (antes, `xcode-26.0`): a API de faixa etária da Apple exige o SDK do iOS 26.2. A 1.8.0 no ar foi compilada nela. Os 7
  perfis resolvem para ela, conferido com `npx eas config --profile <perfil>
  --platform ios`;
- o `UIScene` entra pela atualização do SDK, depois da 1.4 e antes de abril de
  2027.

**O eas-cli do projeto é o 24.8.0** desde 2026-09-25, no branch
`feat/d4-decisoes-de-revisao`, e o `cli.version` do `eas.json` exige
`>= 24.8.0`. O 16.32 imprimia "Build request failed" com a build já criada.
**Passou pela primeira build real em 2026-09-27** (`c4eeeb44`), sem o falso
erro ([evidência](../radiant-app/docs/evidence/2026-09-27-storekit-gerenciar-iphone.md)).

**A primeira build `development` da 1.4 no EAS reprovou** em 2026-09-24
(`0a545c74-…`, commit `c4be0c8`), com `XCODE_BUILD_ERROR`. A causa não foi o
Swift do StoreKit: foi o `sentry-cli`, que tentou enviar os source maps sem
organização configurada. Só `preview`, `production` e `checkpoint-internal`
desligavam o envio. Desde então o `development` também o desliga, e
`development-simulator` e `e2e-test` herdam. Há um contrato
(`scripts/maestro-contract.test.mjs`) que exige isso de todo perfil,
com a herança resolvida. **A segunda build (`ac4b49df`, commit `fd0c630`)
compilou** e abriu num iPhone com iOS 27.2 em 2026-09-24. É a primeira build
com a imagem fixada que chega a um aparelho com iOS 27.

Medições, custo e risco em
[`release/2026-09-24-ios27-decisao-xcode-uiscene.md`](release/2026-09-24-ios27-decisao-xcode-uiscene.md).

Compilar localmente nesta máquina (Xcode 27) precisou, na mesma data, de
contornos que não mudam arquivo versionado: `RUBYOPT=-rlogger` para o CocoaPods
com o Ruby do sistema; `IPHONEOS_DEPLOYMENT_TARGET=15.1` no `xcodebuild`, porque
o Xcode 27 recusa pods abaixo de 15; `npx expo prebuild --platform ios` para
regenerar a `ios/` (estava sem a permissão de iCloud, e o CloudKit derrubava o
app); e `SENTRY_DISABLE_AUTO_UPLOAD=true`. O `expo run:ios` também trava ao
consultar o Simulador por AppleScript: compile com `xcodebuild` e instale com
`xcrun simctl`.

## Branch da trilha Medalhão — dependência nativa (medido em 2026-10-21)

- **Decidido pelo dono em 2026-10-21 e aplicado:** `runtimeVersion` agora é
  `{"policy":"fingerprint"}` no `app.json` (era `appVersion`). A `version`
  continua `1.4.0` e o `buildNumber` não mudou. O motivo: a branch
  `claude/trilha-medalhao-design` traz o `@shopify/react-native-skia` 2.2.12,
  uma dependência **nativa**, e com `appVersion` um `eas update` de uma rota com
  Skia chegaria aos binários 1.4.0 da loja, que não têm o Skia, e derrubaria o
  app. **Desde 2026-10-22 a aba Estude usa o Skia:** a `JourneyMedal` do plano
  2 desenha o `ThemeIllustration`, e por isso a política acima deixou de ser
  opcional. Nenhuma build saiu com isso ainda.
- **O que muda no `eas update`:** o runtime deixa de ser o número da versão e
  passa a ser a impressão digital do projeto nativo. Um binário sem Skia tem
  outro runtime que um binário com Skia, então uma atualização com Skia nunca
  chega ao primeiro. Vale o inverso também: qualquer mudança nativa futura
  (módulo, plugin, `app.json` nativo) cria um runtime novo, e quem ficou num
  binário antigo para de receber atualizações até instalar o build novo. O
  binário 1.4.0 da loja hoje foi publicado sob o runtime `1.4.0`: ele só recebe
  atualização publicada para esse runtime, e o primeiro build feito com
  `fingerprint` ganha um runtime próprio, que ainda não foi medido. Build e
  distribuição seguem com o dono. O splash novo também só chega com build
  nativa.
- **Remede com**, na raiz do repositório:

  ```bash
  node -e "const a=require('./radiant-app/app.json').expo;console.log(a.version, JSON.stringify(a.runtimeVersion))"
  # esperado em 2026-10-21: 1.4.0 {"policy":"fingerprint"}
  grep -n '"@shopify/react-native-skia"' radiant-app/package.json
  # importadores fora do módulo (em 2026-10-22: JourneyMedal.tsx, resolveNodeTheme.ts e types/journey.ts):
  grep -rlE "illustrations/|react-native-skia" radiant-app/src --include='*.ts' --include='*.tsx' \
    | grep -vE '\.(test|stories)\.tsx?$|src/ui/illustrations/'
  ```

## Execução dos planos da trilha Medalhão (medido em 2026-10-27)

**Execução autorizada pelo dono em 25/10:** T00 reconciliado e revisado
independentemente. T01 implementada, revisada (R4: spec/qualidade APPROVED) e
validada pelos 15 validadores configurados do Loop, incluindo `app-quality`
e `app-test`, no Node 20.20.2. Guarda AST no quality, baseline de 135 achados
em 40 arquivos e CTA “Continuar trilha” com seus seis YAMLs/contratos.
[Resultados, limites e continuação](evidence/2026-10-25-medalhao-t01.md).
Writer `run-1792947283114-3566f047`; sessão de leitura encerrada antes dele.
T02 HUD implementada e revisada em 26/10, com pílula compartilhada na trilha
e aula. Validação Loop **15/15** na segunda tentativa (primeira:14/15,
app-quality timeout), writer `run-1793011345601-6bbdc725`. Prova visual finito5
e abertura da folha em iOS/Android nos binários existentes, sem build.
[Entrega, revisões e limites nativos](evidence/2026-10-26-medalhao-t02.md).
T03: a navegação/apresentação e seus contratos permanecem; o exemplo didático
de kV do primeiro uso foi incluído na retirada integral de02/11/2026.
A evidência de26/10 é histórica e não aprova a apresentação sem exercício.
[Auditoria da retirada](evidence/2026-11-02-retirada-conteudo-radiant.md).

**T04 — implementada, revisada e validada em 27/10 (R2 produto/R4 guarda):** medalha temática na abertura,
Pixel no explorar, imagem crítica com texto equivalente, retorno visível e
acessível nos seis tipos registrados e dica/anúncio do botão apto. A conferência
nativa corrigiu dois cortes: indicador de passos e leitura de dose-área. A frase
ficou inteira em cinco linhas no iOS 402pt/maior fonte e duas no Android fonte2,
sem reduzir a fonte. A aula sem nó foi concluída no iOS com “Sem XP nesta
tentativa”, mantendo 18 XP e o progresso visível; as gravações proibidas têm
prova separada nos testes. VoiceOver/TalkBack audível e dispositivo físico não
foram validados aqui. Gate inicial Loop **14/15**: `app-quality` reprovou pela heurística R5 de
nome de arquivo, que sinalizou o Pixel previsto no explorar e seu teste.
O writer `run-1793050819046-ac727bc8` foi fechado como substituído, sem sucesso.
Correção restrita da classificação AST implementada/revisada (R4), com
45/45 contratos e zero regressões na checagem visual estrita, no writer
`run-1793097438356-af6aeb6c`, sem ampliar política ou exceções. Gate final **15/15** aprovado em 27/10
na primeira validação do writer substituto (segunda do objetivo):
`app-quality` 85.698 ms e `app-test` 78.645 ms; sessão de leitura fechada antes
da escrita. Writer final encerrado com `STEP_SUCCEEDED` → `RUN_CLOSED`;
sessão `brain-session-1793049810205-9841870a` encerrada separadamente.
Commit de produto `e52298454bc2342be4b9cc29d1167dbe70e30773` publicado na
branch `claude/trilha-medalhao-design`. CI confirmado em 27/10 para esse SHA:
[App Quality242](https://github.com/andersonsmelo/Radiant/actions/runs/40492879026)
e [Content Scripts147](https://github.com/andersonsmelo/Radiant/actions/runs/40492879042)
concluídos com sucesso. [Registro do CI](evidence/2026-10-26-medalhao-t04/ci-final.json).
[Entrega, revisões e limites T04](evidence/2026-10-26-medalhao-t04.md).
**T04a implementada, revisada e validada em 27/10/2026:** import estático de
`BenchStepRenderer` e dublê global observável do Skia no Jest; seis consumidores
preservam suas asserções e overrides. Revisão independente R1 **Spec PASS /
Qualidade APPROVED**, sem achados acionáveis. Focais **7 suítes/184 testes**,
sete mutações detectadas/restauradas; os dois avisos act foram reproduzidos
na baseline, sem novo ruído. Loop **15/15** na primeira validação configurada,
com `app-quality` completo (100.421 ms) e `app-test` completo (79.356 ms),
Node20.20.2; CLI24.14.1 sob caffeinate. Run `run-1793114254111-2eade8f7`;
sessão `brain-session-1793114147657-b7c59989` encerrada antes do writer por
prevenção brain-links. [Evidência, parecer e validação](evidence/2026-10-27-medalhao-t04a.md).
Commit T04a `ae2e769d89bac2a4de3b11e5a4fe602d86b31323` publicado, árvore limpa
no fechamento em 27/10. CI do mesmo SHA: [App Quality244](https://github.com/andersonsmelo/Radiant/actions/runs/40532975253)
e [Content Scripts149](https://github.com/andersonsmelo/Radiant/actions/runs/40532974409)
concluídos com sucesso. Writer e sessão T04a encerrados separadamente.
O dublê não prova shader, rasterização ou desempenho nativo.

**T05 implementada, revisada e validada em 27/10:** contexto real nos dois
consumidores, régua0–3, neutralidade de zero estrela com estado concluído,
XP real sem caixa, revisão sem Pixel e pose preservada sob movimento reduzido.
P2 de corte ao mudar a fonte foi discriminado e corrigido; R5 iOS aprovou
large→AX5 nos dois resumos. R6 Android aprovou aula fonte2 e revisão fontes2/1,
com scroll/CTA legíveis. Os limites não medidos permanecem na evidência.
Primeiro gate **13/15**, único teste consumidor com mock incompleto;
writer `run-1793116969213-81113b5b` fechado como substituído, sem sucesso.
Fix3 de uma linha aprovado em R7, guardas de autorização intactas,6/6focais.
Gate final **15/15** em `run-1793152438847-57dea062`, primeira validação do
substituto/segunda do objetivo: app-quality86.370ms e app-test78.082ms,
comandos completos em Node20.20.2; CLI24.14.1/caffeinate. Escopo61caminhos,
sem alterar política; código e nativo freeze3 preservados. Fechamento confirmado no preflight T06: STEP_SUCCEEDED→RUN_CLOSED,
sem memória opcional; sessão fechada por CLI. Commit
`d033433f268422020551ef3e4e20d2e121ec8ceb` publicado na branch, árvore limpa
após o push e antes de T06. CI desse SHA confirmado em 27/10: [App Quality245](https://github.com/andersonsmelo/Radiant/actions/runs/40619391185) e
[Content Scripts150](https://github.com/andersonsmelo/Radiant/actions/runs/40619391196), ambos SUCCESS.
Sessão `brain-session-1793116720680-a2a011a9` consultada e fechada antes dos
writers. [Evidência T05](evidence/2026-10-27-medalhao-t05.md).
Próxima entrega após fechamento T07: T08 avaliação. T08–T22 e G1–G8, conteúdo
G2 e decisão T14 continuam pendentes; segundo dia no fechamento e reservado
intocado.

**T06 implementada, revisada e validada em 28/10/2026:** ausência canônica
retorna à trilha; estados válidos mantêm saída e serviço confirma a coleta.
R5 código e R6 nativo aprovados no escopo medido. Loop final **15/15** em
ciclo único, incluindo quality/app-test completos no Node20. Fechamento
`STEP_SUCCEEDED`→`RUN_CLOSED` do writer `run-1793154878719-98187baa` e cérebro
CLOSED confirmados por CLI. Commit `c694f95191d990f78056f4985c958b9ebe7518e5`
publicado, 39 arquivos próprios/hashes conferidos, árvore limpa no preflight
T07. CI do mesmo SHA confirmado em 28/10: [App Quality246](https://github.com/andersonsmelo/Radiant/actions/runs/40677541882)
e [Content151](https://github.com/andersonsmelo/Radiant/actions/runs/40677541815),
ambos SUCCESS. iOS live e máxima inicial, Android normal/máxima inicial
legíveis. Android live não validado por erro de linking do dev client; P3 da
cauda permanece para T17. Disponível/coletado têm prova automatizada, sem
aceite nativo desses estados. Apps/Metro/emuladores encerrados e settings
restaurados. Sem build, instalação, merge ou consumo dos gates humanos.
[Evidência T06](evidence/2026-10-27-medalhao-t06.md).

**T07 encerrada no núcleo em 28/10/2026:** fila real com ListRow e
origens/histórico comprováveis, sem Pixel ou anel; resposta persistida,
retomada, saída e prêmio único preservados nos testes. R2 de código e R3
nativo aprovados no escopo medido. Loop final **15/15**, em ciclo único,
incluindo quality e app-test completos no Node20. Writer
`run-1793196624149-d9c215ee` fechou com `STEP_SUCCEEDED` → `RUN_CLOSED`;
brain `brain-session-1793196240376-47a0d28b` também CLOSED, reconfirmados pela
CLI nesta atualização. Commit de produto
`85ebf0153840d503e6fcd70532529896e8bcc29f` publicado na branch, 50 arquivos
próprios e hashes conferidos. CI exclusivamente desse SHA: [App Quality247](https://github.com/andersonsmelo/Radiant/actions/runs/40722546476)
e [Content152](https://github.com/andersonsmelo/Radiant/actions/runs/40722546361),
ambos SUCCESS, reconfirmados em 28/10. Árvore limpa antes desta atualização.

Em cada OS, fila real de 3 itens → resultado de +12 XP/HUD66 → vazio e saída.
O núcleo iOS em fonte máxima e a abertura máxima inicial Android ficaram
legíveis. **Aceite global do layout bloqueado:** P2 do PushOptIn cortado em
máxima iOS, pendente T17, além do P3 da cauda T06. Android ao vivo e resultado
máximo não validados por erro de linking; vazio máximo iOS e erros/retomada
parcial não medidos nativamente. Cinco corações não provam contagem de grants.
Apps, emuladores e Metro encerrados, configurações restauradas; sem build,
instalação, merge ou consumo de gates humanos. **A T08 foi retomada posteriormente em28/10; ver seu registro abaixo.** [Evidência T07](evidence/2026-10-28-medalhao-t07.md).

**T02/T12 — divisão medida em30/10:** o HUD finito mantém um coração e a
contagem; no ilimitado, apenas ∞. A folha de cinco corações de40pt foi
implementada/revisada no núcleo da T12; sua prova nativa normal/AX5 permanece
pendente. Ver o registro T12 abaixo. T02 preserva HeartsDisplay como API.

**CI T02 medido em 26/10:** commit `9b8b3b6`, Content Scripts145/
`40349301072` e App Quality240/`40349302763` concluídos com sucesso.
T01 no55e21ae já tinha ambos aprovados. Checks do preflight e commits
anteriores não provam o novo SHA.

**Ordem decidida pelo dono em 2026-10-25:** avançar no restante do layout e
fazer a conferência de segundo dia no fechamento. A data do simulador não
interrompe a implementação; a prova continua pendente, sem alterar relógio ou
dados. O [plano integrador](plans/2026-10-25-medalhao-pendencias-e-fechamento.md)
organiza as tarefas faltantes, o inventário/recomeço e os aceites humanos.
Esta entrega é documental; nenhum item de produto foi executado por ela.

**Planejamento revisado pelo dono em 2026-10-25:** solicitada a execução por
subagentes; o [roteiro operacional](plans/2026-10-25-medalhao-execucao-subagentes.md)
define controlador, implementador/revisor por tarefa, recursos e evidências.
A entrega do roteiro também é apenas documental: T00–T22/T04a não foram
iniciadas por ela. Permanecem os aceites específicos de conteúdo, texto máximo,
inventário/política, binário e liberação descritos no plano integrador.

Branch `claude/trilha-medalhao-design`: último commit de produto reconciliado
em 28/10/2026 é `85ebf0153840d503e6fcd70532529896e8bcc29f` (T07), publicado,
com CI247/152 SUCCESS no mesmo SHA. A referência `e522984` pertence à entrega
T04 de 27/10; as refs `b5ac9bf` e `bcf1a90` pertencem ao planejamento de 25/10.
Elas não representam a implementação mais recente desta branch. As PRs #66
e #67 continuam referências históricas da frente; seu estado e a `main`
precisam ser consultados antes de qualquer decisão de merge. Esta atualização
é documental, não inicia T08 nem aprova liberação. Os planos e registros de
execução permanecem no [índice](superpowers/plans/2026-10-21-trilha-medalhao-indice.md).

- **Plano 6 (Pixel): concluído e revisado**, com a revisão final e a correção
  dela (`a294d97`). O aceno foi conferido no simulador.
- **Plano 2 (trilha): tarefa 7 executada, exceto o segundo dia iOS
  (conferir no fechamento, sem data fixa); aceite pendente** (medido
  em 2026-10-23, writer `run-1792757625819-e00263ec`;
  [evidência da retomada](evidence/2026-10-23-trilha-medalhao-retomada.md)).
  - **Segundo dia integral Android: PASS** em relógio real, com o YAML
    corrigido. O simulador iOS reservado permanece preservado para a conferência no
    fechamento, conforme decisão do dono de 25/10; a data histórica não é prazo
    operacional nem bloqueio ao restante do layout.
  - **Momento Android demonstrado.** A lacuna de 2026-10-22 era da gravação. O
    gravador do emulador a 60 fps, com a linha do tempo instrumentada, mostra o
    percurso completo.
  - **Defeito novo, não resolvido:** um quadro do estado final antes do
    percurso, em 2 de 4 gravações sem instrumentação. O conserto parcial em
    `useTrailMomentStyles` (a espera guardava o fim) tem teste vermelho e
    parecer independente favorável, mas o quadro continua em 1 de 4 gravações
    com o conserto. Com logs, ele não aparece (0 de 10), e a causa restante
    não foi observada. **Remedido em 2026-10-23 à tarde e à noite, com o
    rastreamento nativo** (`atrace` e Perfetto) **e sem instrumentação: 0 de 13
    rodadas válidas** (9 rastreadas, 4 limpas). A causa continua sem
    observação, e nenhum segundo conserto foi feito. O rastreamento mostrou que
    o primeiro quadro de animação chega de 24 a 101 ms depois do último commit
    do React, e que nesse intervalo a tela mostrou o começo, não o fim
    ([evidência](evidence/2026-10-23-trilha-medalhao-quadro.md)). Se isso basta para o aceite é
    decisão do dono.
  - **40 concluídas:** só as medalhas visíveis avançam quadros (contador
    nativo). Desempenho de ≈59,7 quadros/s e jank de 0,11–0,50%, em emulador
    Debug.
  - **Bloqueiam o aceite:** o quadro antecipado acima, o segundo dia iOS e a
    **decisão do dono sobre o texto máximo**. No AX5 e no
    Android a 200%, o texto da coluna quebra no meio da palavra
    ("Princípio / s", "24/10/20 / 26", "Com / putadorizada"), e "Lembrete
    diário" sai cortado no Android. Os corredores de 64 pt e a fonte integral
    foram preservados, como pedido.
  - **Gate de 2026-10-23:** `npm run quality` PASS na 2ª rodada (190 suítes,
    2163 testes), e `loop validate` 15/15 no run `run-1792757625819-e00263ec`. A 1ª reprovou num teste de fluxo do momento que é frágil sob
    carga. **O risco se confirmou e foi resolvido no mesmo dia:** o CI da PR
    #66 reprovou em `ef40365` por tempo-limite do Jest no teste "percorre L1 →
    revisão futura → L2". Com `taskpolicy -b`, 3 dos 5 testes do momento
    reprovavam. O `37e7688` deu a esses testes um prazo que cobre as próprias
    esperas e incluiu o tempo de renderização na espera do fim. Os 5 passam com
    a CPU limitada, e "acaba sozinho" continua reprovando quando o fim do
    momento é desligado. CI verde em `37e7688`.
  - **Storybook, resolvido na branch em 2026-10-23:** o bundle não montava
    porque duas stories importavam `lesson-xray-panel.png`, removido de
    propósito em `b06c7eb` (mockup em inglês). As stories deixaram de usá-lo,
    sem arte nova, e `src/test/assetRequires.contract.test.ts` reprova
    qualquer imagem pedida que não exista. Medido num Metro recém-iniciado com
    `STORYBOOK_ENABLED=true`: 500 antes, 200 depois, no Android e no iOS
    ([evidência](evidence/2026-10-23-trilha-medalhao-storybook.md)). Na `main`, o defeito continua até o merge
    da #66.
- **Plano 3 (aula-bancada): feito em 2026-10-24, aguardando o dono.** As
  tarefas 1 a 7 foram feitas e revisadas, com uma revisão final do plano e a
  onda de correção dela (`74bc858..3ec1293`). Os motores ficam preservados;
  as duas aulas de exemplo saíram da branch em02/11/2026. Não promover amostras
  antigas nem repetir seus deep links como cenário disponível.
- **Plano5:** componentes Medalhão preservados. A ordem da retirada local foi
  sucedida pela ADR de02/11; inventário G4 aprovado permanece congelado. Conteúdo
  novo segue exclusivamente o plano próprio, sem aceite nativo inferido.
- **Execução:** subagentes, um implementador e um revisor por tarefa, e uma
  revisão final por plano. Os registros locais dessa execução (ledgers, briefs,
  relatórios) ficam em `.superpowers/sdd/` do worktree
  `.claude/worktrees/trilha-2026-10-20`, que o git ignora. O que importa deles
  está nos registros de execução dos planos.
- **Remede com:**

  ```bash
  git log --oneline origin/main..origin/claude/trilha-medalhao-design | head -40
  gh pr checks 66 --repo andersonsmelo/Radiant
  ```

  A branch `claude/trilha-t6-wip` (`5ffefee`) é histórica: o WIP foi
  reaplicado na tarefa 6 (`7615827`) e não precisa mais ser consultado.

### T08 avaliação — núcleo implementado e validado em 28/10/2026

A Task 10/T08 foi retomada na worktree Medalhão sobre `2af9385`, com um
implementador novo e revisão independente. Os estados bloqueada/inválida e a
apresentação prata foram implementados. A revisão R1 encontrou P2 de identidade
na conclusão sem ID; o autor corrigiu, e a R2 aprovou código/spec/qualidade.
A versão corrigida passou 61 testes focais e 45 sob CPU limitada, com tipos/lint
e contratos aprovados. O percurso real nas duas plataformas mediu bloqueio,
ID inválido, erro1/2 com uma vida cobrada, reforço legítimo semXP e aprovação
posterior com+18XP/total138. Fontes ampliadas: bloqueada/disponível iOS e
resultado Android2.0; resultado iOS máximo, resumo entre processos e troca de
fonte ao vivo seguem delimitados na evidência. Apps, simuladores/AVD e Metro
próprios encerrados, fontes restauradas e produto R2 inalterado. Parecer nativo
R3 aprovou o núcleo medido (Spec BOUNDED/Qualidade APPROVED_CORE_BOUNDED),
sem novo P1/P2 material. Loop final **15/15**, em um ciclo, incluindo quality/app-test completos e os
demais13 validadores. O fechamento original reprovou por escopo após o Metro
criar `expo-env.d.ts`, ignorado pelo Git e ausente na baseline. O run foi
encerrado sem sucesso. Regularização autorizada por Anderson em28/10 no run
`run-1793222933625-71a18c69`, cuja baseline já contém as31 alterações preservadas;
produto e política intactos, sem supervisão retroativa. A regularização também
passou15/15, em seu primeiro ciclo (segunda validação do objetivo, motivada
pela falha de fechamento). O run de regularização fechou com
`STEP_SUCCEEDED` → `RUN_CLOSED`; brain `brain-session-1793222898890-627b3555`
CLOSED, ambos conferidos na CLI. A entrega foi publicada em
`1b987c1981667328b66beb958ac6a42eb3535d75`, com31 arquivos próprios e hashes
conferidos. CI exclusivamente desse SHA: [App Quality249](https://github.com/andersonsmelo/Radiant/actions/runs/40773062430)
e [Content154](https://github.com/andersonsmelo/Radiant/actions/runs/40773062413),
ambos SUCCESS. Árvore limpa antes da entrega P2 priorizada abaixo.
No fechamento T08, T09 Perfil ainda não estava iniciada; PushOptIn foi antecipado
e T09 retomada em29/10, nos registros abaixo. [Evidência T08](evidence/2026-10-28-medalhao-t08.md).

Gates humanos, bloqueio global de layout/T17 e limites nativos anteriores
permanecem. O segundo dia fica no fechamento; o simulador reservado segue
fora desta execução.

### Prioridade por criticidade — correção P2 revisada em29/10/2026

Por pedido de Anderson, R3-SHARED-01 do PushOptIn foi antecipado da T17 antes
da T09. Dois arquivos alterados: altura natural das linhas e remount somente
dos Text após fontScale, preservando copy, estado e handlers. Código R1 PASS;
53 testes/4 suítes e11 sob CPU limitada PASS, com tipos/lint e9mutações rejeitadas.

A prova de28/10 foi revisada em29/10: iOS normal→AX5 ao vivo com o mesmo
rerender da falha e retorno normal, além de abertura máxima separada;
Android normal e início2.0 com cartão inteiro. R2 **BOUNDED/APPROVED_CORE_BOUNDED**:
P2 local corrigido no Home legado em perfil de teste pelo kill switch existente.
Meta diária real cumprida e opt-in nulo; nenhum consentimento/armazenamento
fabricado. A fila Review real estava vazia, logo seu resultado atual não foi
retestado; Android ao vivo e T17 global continuam sem aceite. Demais hosts da
Home não estão certificados por estas capturas. Apps/Metro/AVD próprios
encerrados, fontes restauradas; produto, expo-env e política íntegros.

P3 da cauda T06 e gates G1–G8/G2/T14/segundo dia permanecem separados.
Validação final configurada em29/10: **15/15 PASS**, em um ciclo, incluindo
quality e testes completos do app, API, conteúdo e contratos. Writer
`run-1793236644594-9bfe9664`; cérebro já fechado. No checkpoint P2, T09 ainda
não estava iniciada; a retomada de29/10 consta a seguir. [Evidência P2](evidence/2026-10-28-medalhao-pushoptin-p2.md).

### T09 Perfil — núcleo revisado em29/10/2026

Depois de P2 `a72ddf2` publicado com CI250/155 SUCCESS, T09 foi implementada
por novo subagente e revisada independentemente.14 arquivos próprios de
produto/teste/contratos: identidade sem métricas duplicadas, estante de aulas
reais com recordes, semana que diferencia desconhecido, metas em linhas e
editor de meta preservado até T10. Serviços/economia/armazenamento intactos.

Semana usa somente lastActiveDate válida. Contador nominal separado não
preenche datas: default1 e restauração não comprovam sete dias. Sem tentativa
promovida a dia da sequência ou promessa de meia-noite. G5 permanece pendente
para histórico completo/mudança de significado. Revisões são pendências, sem
alvo inventado. A retirada de Missions/Progress retira também observações
shadow de preview e screen_view antigo, sem efeito de economia dependente.

Código R1 PASS/APPROVED:60 focais normal e CPU limitada,163 consumidores em12
suítes,105 contratos; tipos/lint aprovados e22 injeções causais. Nativo R2
BOUNDED/APPROVED_CORE_BOUNDED: iOS normal→AX5→normal na mesma montagem e
Android normal/início2.0 legíveis com dados reais. Android ao vivo/retorno
perderam rota; reentrada tem lacunas verticais e não recebeu aceite. iOS
inicial máxima tem lacuna PNG nas primeiras palavras da legenda, coberta
integralmente na série ao vivo. Meta só aberta/fechada sem salvar nativamente.
20 PNG versionados com UI/proveniência e limites. Nenhum novo P1/P2 da T09.

Writer `run-1793270590053-a44fc62a`,49nominais/45arquivos reais; cérebro
`brain-session-1793270060578-7d6579be` fechado antes do writer. Apps/Metro/AVD
próprios encerrados, fontes restauradas; animações Android atuais1/1/null
preservadas (divergem do registro P2 antigo0/0/0). Produto/política/expo-env íntegros.
Primeiro ciclo Loop:14/15, app-quality reprovado por três valores visuais sem
token; app-test completo PASS. Correção mínima do autor revisada R3 PASS/APPROVED, sem ampliar
baseline/política; estilos resolvidos iguais dispensaram nova prova nativa
desse delta. Segunda final aprovada **15/15**, em29/10, após a correção; dois ciclos no
mesmo writer (primeiro14/15 preservado). T09 publicada em `c879543`, com
[App Quality251](https://github.com/andersonsmelo/Radiant/actions/runs/40867659374) e
[Content156](https://github.com/andersonsmelo/Radiant/actions/runs/40867659156)
SUCCESS no SHA completo. Writer/cérebro CLOSED e árvore limpa confirmados no
preflight T10. T10 Ajustes retomada no registro abaixo.
G1–G8/G2/T14, P3/T17, segundo dia, aparelho/fala audível/FPS/produção separados.
[Evidência T09](evidence/2026-10-29-medalhao-t09.md).

### T10 Ajustes — núcleo implementado/revisado em29/10/2026

Lista agrupada com controles existentes; meta transferida para Ajustes após
prova da entrada equivalente, preservando Hoje/G5. Backup distingue capacidade
real ausente de erro transitório: iOS funcional com cloud-unavailable, Android
Em breve desabilitado. Lembrete manual em Ajustes mantém condição real de
primeira aula na Jornada e elegibilidade do serviço. Destinos/replay preservados.

R1 identificou dois P2 ao sair durante gravação de meta ou permissão do lembrete.
FIX1 aprovada em R2: filas nos serviços existentes coordenam leituras/escritas
através da desmontagem, inclusive rollback/agendamento. Fórmulas, esquema,
consentimento e política preservados; Back livre.374testes normais/25suítes,
40repetidos sob CPU limitada,105contratos/tipos/strict PASS; lint0erros/24avisos
fora do escopo.17mutações causais aceitas,1tentativa descartada.

R3 nativo BOUNDED/APPROVED_CORE_BOUNDED: normal/máxima inicial separada,
quatro opções sem salvar e Back observados nos clientes existentes dos dois
sistemas. Gesto iOS NOT PASS em duas tentativas, sem causa atribuída ao produto.
Texto máximo iOS exige muita rolagem pelo cabeçalho; sem glifo permanentemente
cortado nas sequências revisadas. P3 visual: chevrons dos três links legais
abaixo dos rótulos, encaminhado à T17/revisão ampla, não resolvido.
Sem aceite de troca de fonte ao vivo, save nativo ou leitores audíveis.

T10 publicada em `6266495908ec1f0b1da1c267b036f700ad53c5d6`,61arquivos,
na branch `claude/trilha-medalhao-design`, PR[#66](https://github.com/andersonsmelo/Radiant/pull/66).
Fechamento confirmado em29/10: writer `run-1793287644499-ac7eb003` teve final
15/15 PASS em um ciclo, STEP_SUCCEEDED → RUN_CLOSED. Cérebro CLOSED.
CI no mesmo SHA: [AppQuality252](https://github.com/andersonsmelo/Radiant/actions/runs/40919553938)
e [Content157](https://github.com/andersonsmelo/Radiant/actions/runs/40919553845)
SUCCESS, assim como os check-runs123608755546/123608754643; reconsultados
em29/10 às14:27 America/Bahia. HEAD/remoto iguais e árvore limpa antes desta
reconciliação documental. Nenhum merge/release aprovado por essa medição.
Originais56/57 foram abandonados de edição com zero
validações finais por declarações nominais incompletas; nenhuma edição fora do
escopo ou sucesso retroativo. Cérebro `brain-session-1793274829208-8cca2b02`
consultado e CLOSED antes do writer. Cleanup nativo CLEAN,27fontes+2protegidos
iguais ao freeze: apps/Metro/AVD/E262 encerrados e fontes restauradas/relidas.
G1–G8/G2T14/G5/P3T17/segundo dia/aparelho/fala/FPS/produção permanecem separados.
### T11 Assinatura — recorte estático implementado/revisado em29/10/2026

Preço/moeda explícitos no bridge/adaptador, planos Medalhão e um botão de compra.
Sem parsing de displayPrice; metadados ausentes omitem equivalência mensal.
R1 apontou P2 no rótulo acessível anual; fix1/R2 e fix2/R3 PASS/APPROVED.
159 focais iniciais,48 fluxo final,47 CPU após fix1 e17 mutações causais;
tipos/lint/copy/AST PASS. Primeira final14/15 falhou strict nos raios; corrigidos,
segunda final15/15 PASS no writer `run-1793305617553-786111c0`; cérebro CLOSED.
STEP_SUCCEEDED confirmado; run close separado é obrigatório antes do commit.
Em 30/10/2026, G6 foi executado no recorte local autorizado do commit
`9a62bca`: Debug novo compilado/instalado no E262, bridge JS recebeu
`price` numérico 19.9/149.9 e moeda BRL; tela mostrou R$ 12,49 por mês
para o anual. StoreKit Testing local, sem compra. O mesmo número 1.4.0(3)
não identifica o binário: hashes built/installed/runtime iguais o comprovam.
[Evidência G6 e limites](evidence/2026-10-30-medalhao-t11-g6.md).
Leitor audível, fonte ampliada, FPS, compra real e aparelho seguem sem prova.
Reservado preservado; sem EAS, OTA, loja ou merge.
[Evidência T11](evidence/2026-10-29-medalhao-t11.md).
[Evidência T10](evidence/2026-10-29-medalhao-t10.md).

### T12 Vidas — núcleo implementado/revisado em30/10/2026

Três chamadores enumerados antes do writer: Journey, LessonFlow e Checkpoint.
Cinco corações40pt, título/prazo reais, Revisar principal quando devido,
Voltar principal sem revisão e Vidas ilimitadas como link condicionado à loja.
Ilimitado protegido nos consumidores; economia/primeira resposta/retomada preservadas.
R1 encontrou P2: lookup extra persistia snapshot antigo e apagava cursor/current
mais recentes. Fix1 usa o retorno da escrita já existente do bootstrap; serviço
inalterado. R2 SpecPASS/APPROVED, P2ADDRESSED, sem novo achado.
229focais em7suítes normais/CPU,5injeçõesfix1 detectadas/restauradas;32históricas
R1 preservadas. Tipos/lint e Maestro40/40 PASS. Contagem de revisão atualiza
no bootstrap; não há alegação de polling contínuo.
**Normal/AX5 da folha NOT_VERIFIED:** GUI Simulator.app ausente no ambiente
ativo; nenhum build/install ou estado sintético para contornar. Cap2 herdado
do AppButton preservado. Leitor audível/FPS/Android e E2E integral ficam pendentes/T18.
Runtime encerrado/8081livre/fontelarge; reservado intacto. CérebroCLOSED;
writer `run-1793361707356-9d160e66`, final configurada15/15 em um ciclo;
recibos/lifecycle na evidência.
[Evidência T12](evidence/2026-10-30-medalhao-t12.md).
Próximo cartão: [T13](superpowers/handoffs/2026-10-30-medalhao-t13-prompt-de-continuidade.md),
com G1 para aplicar alternativa e G3 para aceitar o quadro. Sem aceite global.

**T13/Task15 — alternativa A implementada e revisada estaticamente em30/10/2026.**
Anderson escolheu A+Q1 ao responder “siga conforme recomendação” ao
[pacote concreto](plans/2026-10-30-medalhao-t13-pacote-de-decisao.md).
[ADR da decisão](adr/ADR-2026-10-30-t13-texto-maximo-e-risco-residual-do-quadro.md).
A preserva dois corredores64, fonte/copy lógica e rota; acrescenta hifenização
visual por mapa local, data com quebras por componente e lembrete no footer
rolável estável. Desconhecidas ficam intactas; cobertura não é universal.

RF Spec PASS/Qualidade APPROVED,336focais/7suítes reproduzidos pelo revisor,
tipos/lint e43contratos PASS;29 violações específicas detectadas/restauradas
e1survivor ornamental explicado. Nativo **NOT_VERIFIED0/7**: iOSheadless
falhou no shell/display; AVD abortou por disco insuficiente (2,9GiB livres).
Sem PNG/AX5/200 aplicado, instalação/limpeza/fixture; runtime encerrado,
fontes e reservado preservados. Não há aceite visual integral de T13.
Q1 aceita somente risco residual do quadro0/13 (9rastreadas+4limpas), mantém
causa aberta e observaçãoT18; não declara conserto ou arte/G3global aceitos.
T14 não iniciada. Recorte estático publicado em `19fbde5`, com CI App Quality
41127437509 e Content41127437415 SUCCESS no mesmo SHA, reconfirmados em30/10:
207 suítes/2.833 testes PASS; visualQA0 regressões/41baseline/3exceções.
Final Loop15/15 em um ciclo; STEP_SUCCEEDED→MEMORY_WRITTEN→RUN_CLOSED
confirmados, memória A/Q1 registrada pela CLI e sessão de cérebro CLOSED.
[Evidência e recibos](evidence/2026-10-30-medalhao-t13-a.md).
Próxima ação da T13: completar capturas normal/AX5/Android200 quando o shell/
framebuffer iOS e o espaço para o AVD permitirem. Não pedir G1/Q1 novamente,
não contornar com instalação/limpeza/fixtures e não marcar T13 integral aceita.
[Histórico preparatório](evidence/2026-10-30-medalhao-t13.md).

**Conteúdo — estado medido em 05/11/2026.** Reinício autorizado em 02/11
([ADR](adr/ADR-2026-11-02-reinicio-conteudo-e-foco-tecnologo.md),
[plano único](plans/2026-11-02-planejamento-conteudo-radiant.md)). A narrativa de
PC01 a PC06 está no histórico.

- **Código:** branch `claude/conteudo-reinicio-tecnologo`, publicada, sem PR, com a
  `main` incorporada em 05/11. A retirada só entra na `main` junto com o primeiro lote
  aprovado (PC09). Remede com `git log origin/claude/conteudo-reinicio-tecnologo`.
- **Produção:** nada mudou no binário distribuído. Catálogo vazio, estado `retired`, sem
  migração de dados.
- **Lote do piloto:** cinco aulas e dez itens de checkpoint, sem recusa do contrato. A
  **promoção segue recusada**, sem as seis aprovações por hash e a mídia aprovada. Remede
  com `node scripts/content/check-pilot-payloads.mjs`, no Node 20.
- **Revisão:** o Claude aceitou mapa, briefs, M01.01 e diagramas (PC03-B). As quatro aulas
  novas são **rascunho de IA**: passaram só por um subagente do mesmo modelo, e isso não
  é revisão independente nem aprovação clínica.
- **Texto:** [evidência das quatro aulas](evidence/2026-11-05-pc04-quatro-aulas.md). O
  [Google Doc próprio](https://docs.google.com/document/d/1g7JAN5szNx4qBogWupp363i3HHOgCMSMew6dUA46iwY) guarda a primeira versão e está atrás do repositório.
- **PC06, aberto:** prévias integradas só em desenvolvimento e com opt-in; toque e
  texto ampliado medidos no simulador. **VoiceOver não executado:** o Radiant 1.4.0 (11)
  do iPhone não carrega o Metro, e o dono deixou essa prova de lado por ora, sem tirá-la
  dos critérios ([evidência](evidence/2026-11-05-pc06e-iphone-cliente-sem-metro.md)).
  TalkBack não medido. Offline fica no primeiro lote promovido, por decisão do dono em
  04/11.
- **Q6:** renderer textual existe, contrato editorial recusa. Fora do piloto; é
  pré-requisito de 26 aulas do núcleo.
- **Dependem do dono:** revisor independente; "Produto dose-área" no renderer genérico
  antes de promover a M06.04; marcadores D/E; "para revisão" nos quatro PNGs; nova versão
  do Doc. PC07 a PC09 não foram iniciados.
- **Continuidade:** [prompt atual](superpowers/handoffs/2026-11-05-conteudo-lote-piloto-prompt-de-continuidade.md).

## Prazos de relógio

- **Segundo dia iOS: conferência no fechamento, por decisão do dono em
  2026-10-25.** A data medida no simulador reservado foi 30/10/2026 às 14:07
  ([evidência](evidence/2026-10-23-trilha-medalhao-retomada.md)); é uma
  pré-condição do cenário preparado, não um prazo de execução nem bloqueio
  para avançar nas demais telas. Preservar o container e verificar a revisão
  naturalmente devida só na conferência final. A retirada do conteúdo não
  pode destruir a preparação; o teste legado não aprova o catálogo novo.
- **2026-11-30: vence a política de visual QA.** Os 17 registros de
  `radiant-app/scripts/visual-qa-policy.json` venciam em 2026-10-23 e foram
  renovados em 2026-10-21, a pedido do dono, até o fim do plano 5 da trilha
  Medalhão (FILA 67). Cada registro sai quando o plano refaz o arquivo dele, e
  o que sobrar é revisto nessa data. Depois dela, `npm run quality` reprova em
  qualquer branch que ainda tenha esses arquivos. **Resolvido na PR #69** em
  2026-11-10 (commit `6b13074`): 18 registros saíram com o código corrigido, e o da
  R4 dos personagens foi renovado até 2027-05-31. **A `main` ainda vence em
  2026-11-30 se a PR não entrar antes.** **Remede com:**
  `grep -c '"expiresOn": "2026-11-30"' radiant-app/scripts/visual-qa-policy.json`.

Além desses, nenhum aberto (medido em 2026-09-24). **A verificação de desenvolvedor Android
de 30/09/2026 está cumprida.** No Play Console, `com.ascendcreative.radiant`
aparece "Registrado" com 4 chaves "Verificada", entre elas a chave de
assinatura do Play (`5F:CE:13:…`) e o keystore Default do EAS (`49:CB:9C:2A:…`),
que assina os builds de distribuição interna. Essa última foi adicionada em
2026-09-24 e verificada no mesmo dia. Onde remedir: Play Console → Verificação
de desenvolvedor Android → `com.ascendcreative.radiant`.

## Lançamento nos EUA — no ar (medido em 2026-12-19)

O app está na App Store dos Estados Unidos como **RadTech Daily**. O passo a
passo executado está no [roteiro](store/eua/roteiro-app-store-connect.md); o
detalhe de cada passo, com datas, está no
[histórico](archive/STATUS_historico.md).

| Item | Estado | Medido em |
| --- | --- | --- |
| **Loja pública dos EUA** | `itunes.apple.com/lookup?id=6797078156&country=us` devolve `RadTech Daily`, versão 1.8.0, gratuito, idiomas EN e PT, seis capturas e a descrição em inglês. Endereço: `https://apps.apple.com/us/app/radtech-daily/id6797078156`. **A página não foi aberta por ninguém; só o dado da consulta foi lido.** | 2026-12-19 |
| **Disponibilidade** | App e as duas assinaturas no Brasil e nos Estados Unidos (2 de 175). No Brasil o app segue como `Radiant — Radiologia`, em português. | 2026-12-19 |
| **Ficha em inglês** | Nome `RadTech Daily`, subtítulo `Radiography Study & Review`, textos da [ficha](store/textos-loja-en-US.md), privacidade em `https://saudediagnostica.com/radtech-daily/en/privacy/` e suporte em `/radtech-daily/en/support/`; termos pelo contrato padrão da Apple. | 2026-12-19 |
| **Assinaturas nos EUA** | Grupo `RadTech Daily Unlimited`; `Unlimited Monthly` a **US$ 6.99** e `Unlimited Annual` a **US$ 49.99**, com data de vigência 2026-12-19. A lista de preços mostrou "Alterações futuras (0)" nesse dia; **a linha dos Estados Unidos não foi lida na tela.** Brasil segue em R$ 19,90 e R$ 149,90. | 2026-12-19 |
| **Capturas em inglês** | O grupo obrigatório do console ("iPhone com Dynamic Island, tela média") só aceita 1179×2556 ou 1206×2622. As seis de `docs/store/assets/en-US/` têm 1242×2688 e subiram como cópias reduzidas (`sips -z 2556 1179`), fora do repositório. Quem recapturar deve tirar no tamanho do grupo. | 2026-12-17 |
| **Build no ar** | `1.8.0 (24)`, build `484f71f0` do EAS, da `main` em `0c01a50a`, imagem `macos-sequoia-15.6-xcode-26.2`. Identificador com App Groups, Declared Age Range, Game Center, iCloud, In-App Purchase e Push Notifications. | 2026-12-18 |
| **Negócios** | Acordo de apps pagos e de apps gratuitos ativos até 2027-08-01; conta bancária ativa; formulário fiscal do Brasil e W-8BEN dos EUA ativos. Lido no console com a sessão do dono. | 2026-12-19 |
| **Captura de revisão da assinatura** | `docs/store/assets/en-US/subscription-review.png`, anexada às informações de revisão da 1.8.0. Como refazer: `AGENTS.md`, lições de 2026-12-17 a 19. | 2026-12-18 |

**Não verificado:** o preço de US$ 6.99 na tela de planos num aparelho com conta
dos EUA; a folha de faixa etária da Apple (só aparece no iOS 26.2 ou mais novo,
onde a Apple exige); a página pública americana aberta num navegador.

**Pendente:** as perguntas novas de classificação etária da Apple
(compartilhamento de localização e encontros), com prazo em **2027-01-12** (data
conferida em 2026-12-21 no comunicado da Apple de 2026-11-02; este documento dizia
2027-01-15). O questionário só abre para edição com uma versão em preparo; a
resposta das duas é "não". Os dois avisos da China continental não se aplicam: o
app não é distribuído lá.

**Outros países, medido em 2026-12-21:** além do Brasil e dos EUA, só a Nova
Zelândia foi aberta no console (detalhe adiante). O
[plano de abertura internacional](plans/2026-12-19-abertura-internacional.md), de
2026-12-19, distribui o trabalho em três faixas. Em 2026-12-19 a rodada 1 foi
concluída e o dono fechou a porta P1
([ADR](adr/ADR-2026-12-19-abertura-internacional-porta-p1.md)): doze países em
quatro ondas, versão 1.9.0 com termo genérico no lugar de "tecnólogo" nas aulas, e
Canadá em inglês. Preço por país aprovado em 2026-12-19. **Nova Zelândia aberta no
console em 2026-12-21**, com ordem do dono: app e as duas assinaturas, a NZD 49.99
e 249.99. Horas depois, no mesmo dia, a página pública de lá mostrava a ficha em
inglês (`RadTech Daily`, descrição em inglês); pela decisão I2, o idioma principal
da loja não muda. Preços de Canadá, Reino Unido, Austrália e Filipinas
em vigor em 2026-12-23, e os quatro países abertos no console no mesmo dia. Rodada 2 em
andamento, medido em 2026-12-21: INT-A2 aceita e mesclada (PR 147); INT-B2 aceita e
mesclada (PR 149), e as três páginas HTML dela foram publicadas em 2026-12-22
(hashes conferidos no servidor e pela URL), o que cumpre a condição da onda 1; INT-C2 aceita e mesclada em 2026-12-22 (PR 151): as 40
unidades trocaram o termo nos dois idiomas, com os lotes regenerados no mesmo run;
na unidade de radioterapia em português o termo é "profissional de radioterapia".
INT-A3 (regra no verificador e versão 1.9.0) e INT-B3 (respostas de suporte e plano de
reversão por país) aceitas e mescladas em 2026-12-22 (PRs 153 e 156). A 1.9.0 foi
enviada à revisão da Apple no mesmo dia. União Europeia segue aberta. O
[roteiro de abertura](store/ROTEIRO_ABERTURA_PAISES.md) traz os preços que a
Apple calculou, a ordem recomendada e a pendência da ficha: o idioma principal na
loja é `pt-BR`, e as lojas de língua inglesa fora dos EUA não listam Inglês (EUA).

## Correções na `main` que ainda não estão em versão publicada (2026-12-19)

Sete dos oito defeitos da fila do dono em
[`EUA-B11p-retorno.md`](handoff/lancamento-eua/EUA-B11p-retorno.md), com texto
aprovado por ele. **Só chegam aos alunos com a próxima versão** (a `1.8.0 (24)`
no ar não as tem):

- Textos alternativos que entregavam a resposta: tomografia da unidade 28 (pt-BR)
  e três imagens de ressonância da unidade 29 (pt-BR e en-US).
- Unidade 22: distrator `irreversível`, sinônimo da resposta, trocado por `manual`.
- Unidade 23: pista que apontava para o último passo.
- Revisão com a fila vazia mostrava "Este conteúdo foi atualizado" para todo
  mundo, por uma condição global do currículo em `useReview`. Passou a mostrar
  "Nenhuma revisão pendente"; o aviso de conteúdo atualizado fica para quem tem
  cartão de lição fora do catálogo. Teste novo em `useReview.test.ts`, visto
  falhar antes do conserto.
- Fala do Pixel com "Quatro dias" fixo (pt-BR e en-US). As falas do Pixel só são
  lidas pela tela antiga de quiz, que o aluno não alcança.

**Fora, por decisão do dono:** o defeito 8 (duas URLs num campo de crédito de três
figuras); o app já abre os dois links. **Não verificado:** nenhuma dessas telas
no simulador.

## Bloqueios abertos, por frente

- **Android em produção** — exige 12 testadores **participando** por 14 dias
  (F2). **Remedido em 2026-09-25:** 5 participando de 14 vinculados, e os 14
  dias não começaram. Faltam 7 aceites, e a margem máxima é de 2
  ([FILA](FILA.md)). Só o dono mede, no Play Console. Também abertos:
  questionário IARC (E4), aparelho Android físico (C4) e TalkBack (C5).
- **Currículo e expansão da trilha — direção corrigida em 2026-10-16.**
  O código de migração mantém currículo ativo legado; V3 não foi ativado.
  A base híbrida/L1 e a dívida editorial da L2 continuam no repositório, mas
  revisar uma amostra de aula ou executar piloto deixou de ser condição de
  avanço da frente global, por [decisão do dono](adr/ADR-2026-10-16-evolucao-global-da-trilha-sem-pilotos.md).
  O trabalho seguinte é generalizar catálogo/motor e produção por lotes
  (FILA 54); aprovação de conteúdo e distribuição continuam nos gates próprios.
- **Conteúdo editorial (D4)** — **fechada como superada** em 2026-09-25, pela
  [ADR](adr/ADR-2026-09-25-amostra-l1-d4-e-planos.md), item 2. A classificação da apostila não alimenta o app nem o
  V3, e o conteúdo que ela devia liberar está no ar desde a 1.3.1. O risco do
  catálogo que está no ar segue na auditoria de 2026-08-27 e na migração para o
  V3. **Risco aberto:** não se sabe quem marcou os `ai-bundles.json`, de onde
  sai o catálogo, como `approved`, nem com que critério.
- **Gate H4** (checkpoint, reforço, retomada e acessibilidade) — **fechado e
  na `main`** (PR #34, mergeada em 2026-09-25), conforme a
  [ADR](adr/ADR-2026-09-24-h4-fechamento-e-vida-no-checkpoint.md):
  - os dois defeitos da primeira passagem foram corrigidos (texto do checkpoint
    e texto grande) e reconferidos no simulador
    ([relatório](superpowers/handoffs/2026-09-24-radiant-gate-h4-relatorio.md));
  - a regra de uma vida por pergunta por tentativa (decisão 2 da ADR) está na
    mesma PR
    ([relatório](superpowers/handoffs/2026-09-24-radiant-vida-por-tentativa-relatorio.md))
    e foi **conferida no simulador em 2026-09-25**, em cinco cenários, pela tela
    e pelo AsyncStorage
    ([evidência](../radiant-app/docs/evidence/2026-09-25-regra-de-vidas-simulador.md));
  - o VoiceOver em aparelho segue aberto na [FILA](FILA.md).

## Defeito conhecido

**`ENABLE_REMOTE_SYNC` não desliga o `AuthService`.** A flag controla só a
exibição e o envio da fila de sync; o auth decide por `isApiConfigured()`.
**É inerte em produção**, porque nenhum perfil do EAS define
`EXPO_PUBLIC_API_BASE_URL` (medido em 2026-09-23). Aberto por decisão do dono:
mexer nisso afeta login, sync e o contrato de telemetria. Detalhe em
[`2026-08-21-varredura-qa.md`](../radiant-app/docs/evidence/2026-08-21-varredura-qa.md).

**Na 1.4 publicada, a Estude nunca oferece a conquista** (medido em 2026-09-28, no E2E do item
34). O motor de recomendação da 1.4 exclui o nó de conquista
(`JourneyRecommendationService`, desde `75cc9da`, de 2026-09-14). Depois da
última lição de uma trilha, o botão diz "Aguardando nova etapa" e o card diz
"Você concluiu tudo que está disponível", com a conquista ainda por coletar.
Ela só se alcança achando o card na trilha. A correção local da recomendação
está nos itens 36/39/27 abaixo, por decisão do dono de 2026-10-12
([FILA](FILA.md);
[evidência](../radiant-app/docs/evidence/2026-09-28-e2e-sem-checkpoints-de-botao.md)).

**A trilha no ar ainda ensina pouco e não é medida** (medido em 2026-10-16,
no simulador e no código; [avaliação completa](trilha/avaliacoes/2026-10-16-avaliacao-completa-da-trilha.md)).
- **P0-1, conteúdo:** as 18 lições somam ≈38 perguntas de múltipla escolha só
  em texto, com abertura e "ideia-chave" geradas por modelo
  (`JourneyDefinitionService.ts`), e não há nenhuma imagem radiológica.
- **P1-4, medição:** o analytics de produto é um adaptador vazio. Fica com o
  dono (FILA 43).
- **Reavaliação da tarde, depois do pacote** (22/40 em Nielsen;
  [síntese](trilha/avaliacoes/2026-10-16-reavaliacao-da-trilha.md)): o teto passou para
  dentro da lição.
  - Cada lição mostra **uma** pergunta. A segunda vai para o nó de revisão.
  - O fim reprovado diz "Refazer agora" sem botão para refazer.
  - O erro é explicado com o mesmo texto do acerto.
  - A alternativa certa é a mais longa em 18 de 32 perguntas, e as alternativas
    não são embaralhadas.
  - Três textos de estado da trilha ficam abaixo do contraste AA.

  O [plano de melhoria da trilha](trilha/plano/2026-10-16-plano-de-melhoria-da-trilha.md)
  saiu dessa síntese e das pesquisas reunidas em [`trilha/`](trilha/README.md), com as
  escolhas do dono de 2026-10-16: consertar a lição legada em paralelo ao
  piloto híbrido, ter um item de imagem por trilha neste ciclo e abrir as quatro
  frentes de engenharia.

**Consertados localmente no mesmo dia, sem publicação**
([ADR](adr/ADR-2026-10-16-revisao-paralela-e-lembrete.md),
[evidência](evidence/2026-10-16-pacote-de-confianca-da-trilha.md)):
- o resumo mostra as estrelas da tentativa, com o recorde à parte;
- a revisão não fecha trilha nem custa vida, e devolve uma vida quando vencida;
- a revisão de uma trilha anterior volta a registrar conclusão e XP;
- o lembrete diário saiu do modo sombra e agenda de verdade.

**E2E de volta ao verde** (medido em 2026-10-16, no simulador iOS, sem
Android): a trilha centralizada (`f39ac9e`) tirava da tela o cabeçalho que 12
roteiros usam como âncora. Eles agora rolam até ele. A bateria padrão passou
7 de 8 numa execução, e o `reward-unlock` passou sozinho depois, com o prazo de
rolagem ampliado.
`rating-prompt`, `store-capture` e os `student-checkpoint-*` não foram
executados ([evidência](evidence/2026-10-16-e2e-ancora-de-estude.md)).

## Kill switches reais

Medido em 2026-11-16, na `main` em `3054975`. **O perfil `production` do
`radiant-app/eas.json` liga as seis chaves da 1.6 desde 2026-11-15**, então a
build 1.6.0 sai com todas ligadas; o padrão abaixo vale para qualquer outro
ambiente. Ligadas por padrão:
`ENABLE_LEARNING_ROAD` (trilha contra Home antiga) e `ENABLE_REVIEW`. Desligadas
por padrão, todas da 1.6: `ENABLE_LEAGUE`, `ENABLE_WIDGETS`,
`ENABLE_PERSONALIZED_NOTIFICATIONS`, `ENABLE_DECORATIONS`,
`ENABLE_CONVERSION_PROMPTS` e `ENABLE_RICH_FEEDBACK`. Cada uma se liga com
`EXPO_PUBLIC_<nome>=true`; só o texto `true` liga. São lidas em build, então só
se acionam por build novo ou OTA. `ENABLE_LEAGUE` e `ENABLE_WIDGETS` também
mudam o binário (permissão do Game Center, alvo do widget e App Group) e por
isso **só valem por build novo**. A guarda
`src/config/killSwitches.contract.test.ts` barra flag `ENABLE_*` fixa ou sem
leitor.

```bash
grep -n 'ENABLE_' radiant-app/src/config.ts | grep readBooleanFlag
```

## Melhorias locais — itens 36, 39 e 27 (2026-10-12)

Implementados e commitados em **`a366295175a2ab77e4e2d8cc81cf725d0a37f29c`**,
no branch local `codex/radiant-study-improvements`: reforço persistente nas
avaliações V2, conquista recomendada na Estude e data/hora da revisão.
Validação da implementação: 14/14 validadores; E2E `reward-unlock` passed em
14m25s. Run `run-1791835753802-82105001` fechado, memória validada gravada e
sessões de leitura fechadas. O histórico de reforço é local, sem inclusão no
backup iCloud. **Ainda fora da versão publicada**, que continua em `221e2ec`;
nenhuma build de distribuição ou OTA foi enviada para estas melhorias.
[Evidência](evidence/2026-10-12-itens-36-39-27.md),
[ADR](adr/ADR-2026-10-12-reforco-conquista-e-disponibilidade.md),
[fluxo](CLIENT_FLOW.md) e [arquitetura](ARCHITECTURE_STATE.md).

Reconciliação documental em 2026-10-12, run `run-1791837586006-e2b3a012`:
fluxo, arquitetura, fila e roadmap vinculados ao commit da implementação;
`loop validate` passou 14/14 em um único ciclo. O E2E citado pertence à
implementação e não foi repetido por esta atualização documental.

## Evolução visual — implementada localmente (2026-10-13)

Direção aprovada por Anderson em 2026-10-12; código até `c9169ee`: recomendação
no header rolável de Estude, fundo focado, confirmação explícita de múltipla
escolha e conclusão compacta/factual. Serviços atuais continuam donos das regras.

Testes focados e revisões por tarefa aprovados. **Quatro flows nativos iOS
passaram:** duas lições, offline, conquista bloqueada e coleta após sete lições.
SE 375pt com texto AX2 passou; erros 5→0 abriram recarga mantendo 1/8; repetição
correta no iPhone 17 manteve 110 XP e 8/8. Nove capturas reais registradas.
Revisão integrada corrigiu a retomada defasada e o hint compartilhado da
conclusão; 254 testes focados e retomada nativa suplementar passaram.
Rerevisão aprovada: cursor e hint corrigidos, sem novos defeitos.
**Validação integral aprovada: 14/14**, no terceiro ciclo do mesmo run,
após corrigir causas específicas dos dois ciclos anteriores. QA visual estrito
com 0 regressões; nenhum guarda ou baseline foi flexibilizado.
[Evidência e limites](evidence/2026-10-12-study-experience-implementation.md),
[spec/plano](superpowers/plans/2026-10-12-study-experience-plan.md).

Sem publicação ou integração à main. Editorial/piloto L1, VoiceOver audível,
TalkBack/Android, aparelho físico, assinante real e desempenho comparativo
seguem nos gates próprios. Reduce Motion foi validado em código; tentativa de
controle nativo indisponível não recebeu PASS. Nenhuma mudança em V3,
voz/Rive, analytics, assinatura ou backend.

## Remediação de QA local — medida em 2026-10-14

Pacote local versionado em `13ee173`, branch `codex/radiant-study-improvements`.
Run de entrega fechado, memória validada gravada e sessão do cérebro encerrada.
[Evidência do fechamento](evidence/2026-10-14-qa-remediacao.md#proveniência-loop).

Revisão direta corrigida: superfície legível, resposta persistente, classificação
sem duplicidade, rolagem por pergunta/fase e HUD atualizado. Lição/revisão
hidratam e preservam os marcos de primeiro valor. Retornos à jornada reutilizam
a Home com `dismissTo`, evitando cópias acumuladas na pilha.

Cinco roteiros anteriormente reprovados passaram após manutenção; L1 e revisão
foram novamente aprovadas depois da correção de hidratação. Diálogo nativo de
avaliação da loja aprovado (144 s), com configuração JS de produção isolada,
12 aberturas reais e um primeiro valor. É wrapper Debug, sem prova de Release.
Versão local compilada/instalada reconciliada: **1.4.0 (3)**.

AX5 chegou ao resumo, mas o roteiro integral manteve FAIL na última busca de
resultado; controle separado de resultado/retorno passou. Não há aprovação
integral AX5/VoiceOver. Vinte ciclos no mesmo PID: footprint **285,9→299,0→309,5 M**
(~8,3%, antes ~90%); telas nativas **2→2→2**, componentes **178→178→178** e
uma única Home na pilha. Acúmulo de telas corrigido no cenário Debug medido;
12 leaks/4.832 bytes constantes, sem origem determinada. Gate final **14/14 aprovado, ciclo único**. [Evidências, falhas preservadas e limites](evidence/2026-10-14-qa-remediacao.md).
API pública continua em 502; aparelho físico, compras/CloudKit autenticados,
24 horas reais, Android e distribuição permanecem nos gates próprios.

## Estude abre no nó PRÓXIMO — medido em 2026-10-16

Local, no branch `codex/radiant-study-improvements`, sem publicação. A trilha
abre com o PRÓXIMO centralizado, e voltar à aba preserva a posição: a releitura
de foco deixou de trocar a lista pelo esqueleto. Título e cartão de
recomendação continuam no topo da rolagem. Conferido no simulador (iPhone 17,
1.4.0 (3)); a recentralização depois de concluir uma lição e o AX5 não foram
vistos na tela. [ADR](adr/ADR-2026-10-16-estude-abre-no-proximo-no.md),
[evidência](evidence/2026-10-16-trilha-ancorada-no-proximo.md).

## Configuração sai do Perfil — medido em 2026-10-16

Local, no mesmo branch, sem publicação; fecha o item 32 da FILA. Uma
engrenagem no cabeçalho do Perfil abre a tela Configuração (`/settings`), com
assinatura, backup no iCloud, sons e vibração, conta e sincronização (só com o
sync remoto ligado), ajuda com "Rever apresentação" e a porta do console (só
em desenvolvimento). O Perfil guarda identidade, missões e progresso. Conferido
no simulador (iPhone 17, 1.4.0 (3)); o cartão de conta com sync ligado e o AX5
não foram vistos na tela. [ADR](adr/ADR-2026-10-16-configuracao-no-perfil.md),
[evidência](evidence/2026-10-16-configuracao-no-perfil.md).

## Gate de qualidade

```bash
cd radiant-app && EXPO_NO_DOTENV=1 npm run quality
```

**Remedido em 2026-10-18, após a medição da FILA 61,** na branch
`claude/fila61-android-medicao`, sobre a `main` em `d7bd696` mais os 15 arquivos
declarados desta frente: `EXPO_NO_DOTENV=1 npm run quality`, no Node v20.20.2,
deu **exit=0**, com **175 suítes e 1.794 testes** no Jest em banda única,
1 snapshot e zero regressões não aprovadas no Visual QA estrito
([extrato e validação do Loop](evidence/2026-10-18-fila61-android-emulador/gate.txt)).
É validação local; o CI da `main` em `d7bd696` foi confirmado verde antes da
frente. Autoridade do comando: `.github/workflows/radiant-app-quality.yml`.

Testes e builds do app rodam no **Node 20**; só a CLI `loop` usa o 24. Confira
com `node --version` antes de citar qualquer número.

### O que o gate NÃO pega

- **Não empacota o app.** Um app que não abre passa nos 19 passos (aconteceu em
  2026-08-21). Subir no simulador faz parte de verificar uma entrega.
- **Os flows do Maestro não rodam no gate.** O contrato confere estrutura e,
  desde 2026-10-12, cruza os seletores da navegação com o rótulo acessível do
  cabeçalho por AST. Isso ainda não verifica renderização, toques nem diálogo
  da loja; estes exigem execução no simulador ou aparelho.
- **`npm run quality` e `loop validate` são conjuntos diferentes.** Ao mexer em
  documentação governada, rode os dois.
- **Os testes de `scripts/content` rodam no CI desde 2026-09-23**, em
  `ubuntu-latest`, que diferencia caixa (`.github/workflows/content-scripts.yml`,
  com 6 exclusões nomeadas no próprio arquivo — falhas anteriores, que não são
  de caixa). Antes, rodavam só no `loop validate`, no macOS. Nos scripts, o caminho é `conteúdo/`,
  minúsculo e em NFC, como o `git ls-files` mostra (corrigido em 2026-09-23;
  medições no [histórico](archive/STATUS_historico.md)). A exceção é
  `conteúdo/fontes/library-catalog.json`, que cita `Conteúdo/*.pdf` de
  propósito, porque aponta para o acervo local.

## Repositório

**Remedido em 2026-10-12:** `git ls-remote origin refs/heads/main` confirma
`221e2ecc3253266d5498090f4d7a4f51f875c1fe`; `gh pr list --state open` não lista
PR aberta. A implementação `a366295` está somente no branch local
`codex/radiant-study-improvements`, depois da base `376d8de`. Esta atualização
é documental, sem push, merge ou publicação.

Medido em 2026-10-10, às 09:55:
- **`origin/main` está em `221e2ec`,** o merge da #38, com o CI verde:
  `Content Scripts` e `Radiant App Quality`. Antes dela, as PRs
  [#35](https://github.com/andersonsmelo/Radiant/pull/35) (estado do dia,
  relatório da nuvem, ADR e E2E completo),
  [#36](https://github.com/andersonsmelo/Radiant/pull/36) (defeito 1) e
  [#37](https://github.com/andersonsmelo/Radiant/pull/37) (renovação
  desconhecida e prompt (5)) entraram na noite de 2026-09-25, nessa ordem e
  por merge commit. Quem fez o merge foi o agente, com autorização do dono na
  conversa. O CI de cada PR estava verde, e **o da `main` passou nos três
  merges**: `Content Scripts` e `Radiant App Quality` verdes no `15e0257`, no
  `cab01c0` e no `e992686`, este às 21:24.

  ```bash
  gh run list --branch main --limit 6
  ```
- **Antes delas,** as PRs #32, #33 e #34 entraram em 2026-09-25, por uma
  sessão na nuvem
  ([prompt (4)](superpowers/handoffs/2026-09-24-radiant-prompt-de-continuidade-4-nuvem.md),
  [relatório](superpowers/handoffs/2026-09-25-radiant-relatorio-sessao-nuvem.md)).
- **A [#38](https://github.com/andersonsmelo/Radiant/pull/38) entrou na `main`
  em 2026-10-09, às 16:18,** por merge commit (`221e2ec`), feito pelo agente
  com o ok do dono na conversa. Tinha 42 commits e o CI verde na `1522bda`:
  `content` e `quality`. O branch remoto `feat/d4-decisoes-de-revisao` não
  foi apagado; apagá-lo é do dono.
  - O CI também passou em cada push anterior do dia.
  - A revisão do Codex apontou dois defeitos, que foram consertados na
    `3db5f8d`, com as threads respondidas e resolvidas.

  O branch leva:
  - a D4, a guarda de sincronia, o eas-cli e as evidências da regra de vidas e
    do aquecimento;
  - as três ADRs de 2026-09-25;
  - o "Gerenciar", o preço da loja e a ordem dos planos (`4afcd15`);
  - o Ask to Buy no StoreKit Testing e o conserto da tela da assinatura, de
    2026-09-27, e os consertos da revisão da PR (`3db5f8d`);
  - de 2026-09-28, numa sessão só:
    - o anúncio da perda de vida na lição (FILA, 25);
    - o bump para `1.4.0` (FILA, 20);
    - as variantes da amostra da L1 (FILA, 7a);
    - os sons e a vibração na lição do aluno, já sem o som do coração
      (FILA, 31 e 26);
    - as lições de medição, de escopo e de simulador, no AGENTS.md;
  - de 2026-09-28, em outra sessão, o conserto do aquecimento (FILA, 12): o
    fundo animado para fora de foco
    ([evidência](../radiant-app/docs/evidence/2026-09-28-aquecimento-conserto-simulador.md));
  - de 2026-09-28, na mesma sessão, o ícone de sequência pausado fora de foco
    (FILA, 33), com o hook de foco compartilhado em `src/ui/useScreenFocused.ts`;
  - de 2026-09-28, na mesma sessão, **a trilha sem os checkpoints de botão**
    (FILA, 29 e 34): as trilhas do catálogo passam de lição a lição, e as 5
    avaliações da V2 ficam
    ([ADR](adr/ADR-2026-09-28-checkpoints-de-botao-saem-da-trilha.md),
    [relatório](superpowers/handoffs/2026-09-28-radiant-sem-checkpoints-de-botao-relatorio.md));
  - as conferências no iPhone de 2026-09-27. O aquecimento ganhou, às
  18:06, a segunda passagem no simulador: uma estrela só já custa 28 % de um
  núcleo, e a aba visitada continua montada e animando, o que leva a CPU de
  ~42 % para ~66 % ([evidência](../radiant-app/docs/evidence/2026-09-25-aquecimento-simulador.md),
  [FILA](FILA.md), achado 5).
  - **Consertado em 2026-09-28:** com o fundo parado fora de foco, o Perfil
    depois da Estude foi de 63,6 % para 43,9 %, e a assinatura empilhada
    sobre as abas, de 65,3 % para 31,4 %, na mesma passagem. A tela em foco
    custa o mesmo, ~39 %.
  - **O resto, também consertado em 2026-09-28** (FILA, 33): era o ícone de
    sequência, que respirava fora de foco no HUD e no Perfil. Com ele
    pausado, a assinatura sobre as abas foi de 30,7 % para 0,1 %.
- **Push e PR, decidido pelo dono em 2026-09-25:** o push está autorizado; PR,
  **uma por dia, às 21 h**, com o acumulado. O merge continua sendo do dono.
  A de 2026-09-27 é a #38, que entrou em 2026-10-09. O branch
  `docs/envio-1-4-0`, com o registro do envio e a documentação de 2026-10-10,
  está no remoto e **aguarda PR**, que precisa do ok do dono.
- **O remoto tem a `main`, os quatro branches das PRs #35 a #38**, que já
  entraram e não foram apagados (`docs/estado-2026-09-25`,
  `fix/defeito-1-licao-concluida`, `fix/renovacao-desconhecida` e
  `feat/d4-decisoes-de-revisao`), **e o `docs/envio-1-4-0`**, ainda sem PR
  (medido em 2026-10-10, às 09:55). Apagar os mergeados é do dono. Os
  25 branches mergeados antes foram apagados em 2026-09-25, por decisão dele.
  A lista, com a ponta de cada um para restaurar, está em
  [`release/2026-09-25-branches-remotos-apagados.md`](release/2026-09-25-branches-remotos-apagados.md).
- **Continuidade do conteúdo, 05/11/2026:**
  [lote do piloto](superpowers/handoffs/2026-11-05-conteudo-lote-piloto-prompt-de-continuidade.md);
  aulas escritas e publicadas na branch, sem revisão independente.
  O [prompt (25)](superpowers/handoffs/2026-10-19-radiant-prompt-de-continuidade-25.md)
  é histórico da frente anterior; não rege a sequência atual de conteúdo.
- **Simuladores:**
  - o `A5FA5443-…`, do gate H4, já conferiu a regra de vidas na tela, em
    2026-09-25
    ([evidência](../radiant-app/docs/evidence/2026-09-25-regra-de-vidas-simulador.md)).
    Ficou com o checkpoint aprovado e 2 vidas. Se ele fica ou é apagado, o
    dono decide;
  - o `E3C547AE-…` ("iPhone 17 (iOS 26.5)") foi usado no StoreKit Testing em
    2026-09-27 e ficou com uma assinatura mensal de teste aprovada, ∞ no HUD.
    Em 2026-09-28, das 14:31 às 14:47, mediu o conserto do aquecimento, e
    terminou desligado, com Reduzir Movimento desligado. Das 15:28 às 15:40,
    mediu o ícone de sequência, e terminou do mesmo jeito. Nessa segunda
    passagem, as chaves de progresso ficaram byte-idênticas às do início.
    As transações se apagam no Transaction Manager do Xcode.
    `radiant-app/ios/` ficou com o `.storekit` e o esquema marcado; um
    `prebuild --clean` desfaz isso.

**Worktrees, medidas em 2026-10-18 às 18 h:** a `zealous-shannon-01c8e3` foi
removida em 2026-09-24. Em `.claude/worktrees/`, todas limpas:
- `trusting-mestorf-a5ca83` e `dazzling-ishizaka-883871`, do E1, já na `main`
  pela #49;
- `maestro-nativo` (#48) e `review-42` (#47), já na `main`;
- `argon-trilha` e `sharp-dijkstra-747d12`, já na `main`;
- `r6-store-revisao` (R6, A4, R8 e C1), já na `main` pela #50;
- `fila62-rolagem`, a branch da FILA 62.

Cada uma guarda runs do Loop que o git ignora. Remover as já integradas é
decisão do dono.

Desde 2026-10-18, os logs da bateria do E1 (da `dazzling-ishizaka-883871`) e
os do vermelho do E1 (da `trusting-mestorf-a5ca83`) estão versionados em
`docs/evidence/2026-10-18-e1-animacao-desligavel-em-teste/`. O resto da
`radiant-app/.maestro/artifacts/` das duas não foi copiado e se perde com a
remoção: as capturas e os logs completos, uns 400 MB, inclusive o
`reward-unlock` antes e depois. A
`Radiant-release` está numa `main` local antiga (`21c42b6`), e quem for usá-la
começa por `git pull`.

```bash
git fetch origin && gh pr list --state open
git worktree list
for w in .claude/worktrees/*/; do echo "$w $(git -C $w status --porcelain | wc -l)"; done
```

## Cérebro do projeto (Obsidian)

Medido em 2026-09-23: das 10 notas, as 8 de base não mudam desde 2026-07-24 e
têm fatos vencidos. A `05 Aprendizados validados` tem 319 entradas, porque
`loop memory write` só acrescenta nessa nota. **Para estado, vale este
arquivo, não o cérebro.** Reprojetar as notas exige um comando novo no Loop,
decidido pelo dono em 2026-09-23 e ainda não construído.

## Trilha — estado em 2026-10-18

**Na `main` em `d7bd696` (medido em 2026-10-18, às 18:57), sem build de distribuição
nova:** o merge da PR #51 está confirmado, com o CI da `main` verde. A loja segue
com a `1.4.0 (12)`, do `221e2ec`. Levantamento completo do período em
[`trilha/2026-10-18-levantamento-do-que-foi-feito.md`](trilha/2026-10-18-levantamento-do-que-foi-feito.md).

- **G0–G4** (PR #39, Codex): catálogo, unidades, contrato editorial e revisão
  por item com journal. O aluno responde antes do gabarito, e a ajuda não dá XP
  ([evidência G4](evidence/2026-10-17-trilha-g4-resposta-antes-do-gabarito.md)).
- **Lição honesta** (PR #40, Argon): sem "Quiz:", resumo de 0 estrela sem
  celebração ([evidência](evidence/2026-10-17-trilha-licao-honesta-e-revisao-g4.md)).
- **Motor híbrido** (PRs #42 e #43): a lição usa todas as perguntas, mostra o
  feedback por item e devolve o erro no fim. O primeiro contato não custa vida.
  A régua de estrelas é para N perguntas, e perder a última vida no último
  retorno conclui a lição
  ([relatório](evidence/2026-10-18-motor-hibrido.md),
  [ajustes](evidence/2026-10-18-pr42-ajustes.md),
  [ADR](adr/ADR-2026-10-18-regua-de-estrelas-e-ultima-vida.md)).
- **A1** (PR #45): a versão nova de conteúdo preserva a data de revisão do item,
  sem herdar evidência ([relatório](evidence/2026-10-18-a1-preserva-data.md)).
- **E2E sem animação** (PR #49, FILA 49 e 57) e **`main` pronta para build**
  (PR #48, FILA 59): seções próprias abaixo.

**Gate medido em 2026-10-18:** o CI da PR #48 passou no `20292e9`, cuja árvore é
idêntica à da `main` em `b59e216` (`git diff` vazio). O `loop validate` desse
commit deu 15/15. Antes, na branch da PR #45, o `npm run quality` tinha dado 173
suítes e 1.763 testes.

**Integrados em 2026-10-18 pela [PR #50](https://github.com/andersonsmelo/Radiant/pull/50)
(`2304c94`):** o A3 (quarentena do registro inválido) e o A4 (agregado legado),
na seção abaixo; o R8 (README curto da trilha); e o C1 (contrato de conteúdo).
Cada um tem evidência própria em `evidence/2026-10-18-*`.

**FILA 62, integrada em 2026-10-18 pela [PR #51](https://github.com/andersonsmelo/Radiant/pull/51)
(`d7bd696`):** as duas guardas de rolagem do Maestro leem os 17 roteiros que
rolam. A completude usa a AST e confere também a grafia consumida pelas guardas.
Nenhum YAML mudou. CI da `main` confirmado verde em 2026-10-18
([evidência](evidence/2026-10-18-fila62-guardas-de-rolagem.md)).

**Ainda aberto:**
- **A2:** decisão do dono na [FILA 61](FILA.md). O passo 1 foi medido em
  **emulador Android** em 2026-10-18: 5.000 cartões gravam, mas a leitura do
  valor único falha na CursorWindow. A cota total também continua sendo um
  limite nos tetos; aumentar só essa cota não resolve a leitura por valor;
- da FILA 54:
  - VoiceOver e TalkBack audíveis;
  - o G6 em aparelho e na tela inteira. O caminho de dados foi medido em
    2026-10-19 no emulador: abrir a revisão com 1.000 cartões teve p95 de
    ~380 ms a frio, e confirmar, ~80 ms
    ([evidência](evidence/2026-10-19-g6-caminho-de-dados.md));
  - **dono:** republicar a política e o suporte (versão de 2026-10-19) antes
    da build que inclui o progresso no backup do iOS;
- conteúdo de 10 a 15 itens por lição, que depende da FILA 45.

**Continuidade atualizada em 2026-10-19 à noite:**
[prompt de continuidade (25)](superpowers/handoffs/2026-10-19-radiant-prompt-de-continuidade-25.md).
Em 2026-10-19, o Claude integrou as PRs #52 a #62 com autorização do dono,
dada na conversa, e conferiu cada merge no GitHub. A última foi a
[PR #61](https://github.com/andersonsmelo/Radiant/pull/61), do G7, às 19:09, depois de a branch ser atualizada com a
`main` e o CI passar de novo.
A [ADR de coordenação](adr/ADR-2026-10-18-claude-planejador-e-executor.md)
permanece como registro da decisão anterior.

## Store de revisão — R6, medido em 2026-10-18

No Node, com identificadores no comprimento dos do catálogo V2:
- 1.000 cartões e 1.000 tentativas ocupam 1,09 MiB, com leitura fria de 18 ms;
- 5.000 cartões e 2.000 tentativas ocupam 4,01 MiB, com leitura fria de 61 ms.
  São 67% dos 6 MB padrão do AsyncStorage no Android, divididos com as outras
  chaves.

O **A2 continua aberto**, agora com o passo 1 da FILA 61 medido em
**emulador Android 14 / API 34 / arm64**, com 2 GB de RAM, num Mac M5,
em 2026-10-18 às 18:57. Valor de 1,9 MiB voltou íntegro; de 2,0 MiB em diante,
falhou na CursorWindow. O store de 1.000 cartões (1.143.057 bytes) foi legível,
com mediana de leitura fria de **137,5 ms**; o de 5.000 (4.203.057 bytes) foi
gravado, mas não lido, com `inspect().readable=false`. **Os tempos são do
emulador, sem equivalência com aparelho de entrada.** O build manteve 6 MiB.
`getCards()` captura o erro e devolve `[]`, ao contrário do estado explícito
do `inspect()` usado na medição. Trocar o desenho do storage continua sendo
decisão do dono; aparelho físico e G6 amplo permanecem abertos.
[Evidência e limites](evidence/2026-10-18-fila61-android-emulador.md).

**Entrega integrada em 2026-10-19 pela [PR #52](https://github.com/andersonsmelo/Radiant/pull/52)
(`cb0bedc`).** Na abertura, em 2026-10-18: medidor, testes e documentação no commit
`e6fab1203482098ed3311d0b5e7053c4f3ad88d6`. Os checks `content` e `quality`
desse commit terminaram em `SUCCESS` (último às 19:10:16, America/Bahia).
`loop validate` aprovou 15/15 em um ciclo; run `run-1792360977572-2fb18e53`
fechado após `STEP_SUCCEEDED` e `MEMORY_WRITTEN`, e sessão de leitura fechada.
App, emulador e Metro encerrados; link temporário da API removido.
**A2 continua com o dono.**

O **A3 está consertado**. Um cartão ou uma tentativa inválidos não deixam mais
o store inteiro ilegível: o registro vai para a quarentena
`@radiant:item_review_quarantine_v1`, gravada antes do store, e a revisão segue
com o resto. O cartão em quarentena sai da agenda, por decisão do dono. Schema
futuro e JSON quebrado continuam indisponíveis, sem escrita.
[Evidência](evidence/2026-10-18-r6-store-de-revisao.md).

No mesmo dia, o **A4 foi consertado**. O cartão legado da lição avançava uma
vez por item respondido, e agora avança uma vez por sessão, no último item da
lição na fila, com o resultado agregado.
[Evidência](evidence/2026-10-18-a4-agregado-legado.md).

## G4 no Android, acessibilidade e G7 — FILA 54, medido em 2026-10-19

No emulador Android de entrada (API 34, 2 GB), com o dev client da FILA 61:
- **o G4 funciona:** acerto, erro, ajuda e resumo "3 de 3" com "+4 XP", em
  seis capturas com hash;
- **defeito achado e consertado no mesmo dia:** com "Remover animações"
  ligado, o cartão da revisão não aparecia. O `useCardEnter` foi consertado na
  FILA 64 e integrado pela #55 (`59e69e5`)
  ([evidência](evidence/2026-10-19-fila64-cartao-sem-animacao.md));
- **o roteiro do G4 ainda não serve no Android:** com animação, o Maestro não
  avança, e o argumento do E1 não chega ao app no Android.

Acessibilidade, lida pela árvore nas duas plataformas, sem leitor audível:
rótulos, papel e estado das alternativas estão certos. A revisão passou a
anunciar o resultado ao leitor de tela. Antes, só o Android o recebia, pela live
region.

G7: o inventário tem 65 chaves do AsyncStorage em 8 classes, e uma guarda de AST
reprova chave nova fora dele
([evidência](evidence/2026-10-19-fila54-g4-android-g7.md)). As três decisões de
recuperação foram tomadas por Anderson e executadas no mesmo dia
([ADR](adr/ADR-2026-10-19-recuperacao-local-backup-schema-e-reset.md),
[evidência](evidence/2026-10-19-g7-decisoes-de-recuperacao.md)):
- a jornada deixou de gravar por cima de um store com schema mais novo;
- o `app.json` inclui o progresso no backup do iOS. Medido no simulador: a chave
  liga e desliga o atributo de exclusão. O efeito chega ao aluno só numa build
  nova;
- não há reset dentro do app. A política e o suporte explicam como zerar em cada
  plataforma. A versão publicada continua a de 2026-07-29 até ser republicada.

**Na tarde de 2026-10-19, a regra da jornada foi estendida às outras stores de
aprendizagem e economia**, e entrou na `main` pela [PR #61](https://github.com/andersonsmelo/Radiant/pull/61)
(`d2ec52c`) às 19:09. Das 22 chaves, 8 já recusavam e 5 gravavam por cima ou apagavam: as
tentativas, o domínio, a assinatura e os dois checkpoints. Essas 5 agora
recusam. A mescla do backup do iCloud, que escrevia na jornada por fora da
guarda, também recusa. A migração da 1.4 não zera mais as vidas diante do
marcador de uma versão mais nova. Nada disso protege a `1.4.0` publicada, só a build
que levar o código ([evidência](evidence/2026-10-19-g7-schema-desconhecido.md)).

**Cinco stores não têm `schemaVersion`. O dono decidiu em 2026-10-19 à
noite:** as vidas e a meta diária passam a ler `schemaVersion` sem mudar o
formato e recusam gravar por cima de qualquer versão declarada, porque nunca
gravaram uma; a agenda SM-2, a gamificação e o ledger ficam como estão até a
primeira mudança de formato de cada uma. Diante de vidas de uma versão mais
nova, a build antiga usa o que entende só em memória e não guarda o gasto.
O código entrou na `main` pela [PR #64](https://github.com/andersonsmelo/Radiant/pull/64), em 2026-10-19 às 20:00
([evidência](evidence/2026-10-19-g7-vidas-e-meta-diaria.md)).

```bash
cd radiant-app && npx jest src/storage src/features/student-checkpoints/repositories.test.ts src/features/progress-sync/LocalProgressAdapter.test.ts src/features/storage-migration src/features/hearts src/features/daily-goal
```

## A `main` pronta para build — FILA 59, medido em 2026-10-18

Na `main` em `cc67243`, num dev client Debug do Xcode 27.1 e em dois simuladores
iPhone 17 Pro com iOS 26.5:
- 6 dos 7 roteiros que só tinham passado pelo contrato estático passaram
  nativamente: `learning-critical-path`, `offline-relaunch`,
  `student-checkpoint-no-duplicate-effect`, `store-capture`, `reward-unlock` e
  `radiant-1-4-primeira-execucao`;
- o `radiant-1-4-segundo-dia` passou numa sonda com fixture. **O dia 2 com
  relógio real fica para 2026-10-19, a partir das 12:45 (−03)**, no simulador
  `5FD8C926` (FILA 59);
- `store-capture` e `segundo-dia` estavam desatualizados em relação ao app e
  foram corrigidos. Nenhum defeito do app apareceu;
- a prova nativa do G4 está feita, com seis capturas versionadas com hash.
  Em 2026-10-19, o roteiro passou de novo, sem alteração e com o argumento do
  E1, no simulador `E262D4C1` (FILA 54).

[Relatório, logs e capturas](evidence/2026-10-18-main-pronta-para-build.md). O
Debug não prova a build Release; a build e o envio continuam com o dono.

**Dia 2 em 2026-10-19 (FILA 59):** o `radiant-1-4-segundo-dia` passou com
relógio real no `5FD8C926`, às 13:56, servido pela `main` em `cb0bedc`. O
roteiro passou a centrar o nó da revisão antes do toque, que antes caía na
barra de abas ([evidência](evidence/2026-10-19-fila59-dia-2.md)). No mesmo dia,
as PRs #52 a #56 entraram na `main`, e o gate local da `cb0bedc` passou: 178
suítes, 1811 testes, os contratos e o QA visual.

**Defeito achado em 2026-10-18 à noite (FILA 63) e consertado na `main` desde
`ef82969` (PR #53, 2026-10-19).** Entre `a1f26f6` e esse merge, o journal
por item recusava ~1 em 1.613 avaliações aprovadas e ~1 em 1.061 lições, porque
o sufixo aleatório do id compunha "rg", "cpf" ou "pacs" e o detector de dado
sensível o reprovava. A avaliação ficava em "Nao foi possivel registrar o
checkpoint agora.". Uma build feita de um commit anterior a `ef82969` leva o defeito. A
`1.4.0` publicada não tem o journal. [Evidência](evidence/2026-10-18-fila63-id-recusado-pelo-detector.md).

## E2E sem animação — FILA 49, medido em 2026-10-18

Lançado com `-radiantReduceMotion 1`, o app liga "Reduzir movimento" sem mexer
no sistema: o fundo estrelado para e o confete não sobe. Os 24 `launchApp` dos
18 roteiros Maestro passam o argumento, e o contrato exige isso (contagem do
YAML em 2026-10-18, já com o roteiro do G4). Só no iOS: no Android o argumento
não chega ao app.

No `reward-unlock`, no simulador iOS e sobre a `main` em `cc67243`, o roteiro
inteiro caiu de 18 min 10 s para 3 min 48 s. A tentativa de rolagem até o
cabeçalho caiu de 8–11 s para 2,3–3,7 s. O plano pedia menos de 2 s, e isso
**não** foi atingido: o resto é a desaceleração da lista, e a decisão está na
FILA 60. A bateria padrão passou 7 de 7 com o argumento, no mesmo dia. Não
rodaram com o argumento `rating-prompt`, `review-due`, os
`student-checkpoint-*`, `store-capture` e `hybrid-native-evidence`. O
`radiant-1-4-segundo-dia` rodou com o argumento em 2026-10-19, no dia 2 da
FILA 59, e passou.

O E1 expôs também que o centramento do Maestro podia deixar o botão "Continuar
jornada" sob o HUD. Os três roteiros que o tocam agora rolam de volta.
Integrado na `main` em 2026-10-18 pela [PR #49](https://github.com/andersonsmelo/Radiant/pull/49) (`e2e0524`).
[Evidência](evidence/2026-10-18-e1-animacao-desligavel-em-teste.md).

## "Remover animações" no Android — FILA 64, medido em 2026-10-19

Com as três escalas de animação do Android em 0, que é o que "Remover animações"
faz, o cartão da revisão não aparecia na `main` em `d7bd696`. A sessão mostrava
"1/3" e "Sessão ativa", sem pergunta nem alternativas. A causa, medida no
emulador `radiant-entrada-api34`: o `useCardEnter` começava a animação antes de
saber a preferência, e o retorno nativo da animação interrompida gravava
opacidade 0 por cima do 1.

O conserto está na branch `claude/fila64-cartao-sem-animacao`, ainda **não**
integrada, e muda só o hook. Com ele, revisão, quiz e início legado mostram o
cartão com escala 0 e com escala 1. O Android não está em produção (a 1.3.0
segue em teste fechado), e o iOS com "Reduzir movimento" no sistema não foi
medido. [Evidência](evidence/2026-10-19-fila64-cartao-sem-animacao.md).

```bash
cd radiant-app && npx jest src/ui/__tests__/useCardEnter.test.tsx
```
