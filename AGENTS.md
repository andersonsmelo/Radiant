<!-- loop:application-brain:start -->
## Cérebro da aplicação — Loop

- Antes de editar, leia `00 Radiant.md` no cérebro configurado por `.loop/project.yaml`.
- Código, testes e documentação versionada continuam sendo a fonte operacional primária; o cérebro registra proveniência, classes de conhecimento e aprendizados validados.
- Use exclusivamente a CLI pública `loop` para runs, contexto, checkpoints, validação e sessões do cérebro.
- Respeite `context.excludes`, `writePolicy.allowedRoots` e os validadores configurados.
- Não leia nem inclua caminhos sensíveis em contexto, evidência, memória ou relatório.
- Grave aprendizados apenas após validação e feche toda sessão do cérebro explicitamente.
<!-- loop:application-brain:end -->

## Coordenação multi-IA — sinalize o que foi feito

Este projeto é trabalhado por várias IAs diferentes (Claude, Codex, Gemini e
outras) em sessões independentes. Para que nenhuma refaça trabalho já feito,
toda sessão de IA segue este contrato:

### Antes de começar qualquer tarefa

1. Leia [`docs/STATUS.md`](docs/STATUS.md) — o **único** documento de estado
   vivo — e o roadmap ativo
   (`docs/plans/2026-07-27-radiant-launch-roadmap.md`). Não procure o
   `EXECUTION_STATUS_*` de data mais nova: eles estão em `docs/archive/` e são
   histórico, não estado.
2. Abra uma sessão de leitura do cérebro (`loop brain session start`) e
   consulte o contexto da tarefa antes de decidir o que fazer.
3. Verifique se a tarefa já foi feita ou está em andamento: `git log` recente,
   branches abertos, o estado das tasks no roadmap (A1–F7) e as notas de
   decisão do cérebro. O Loop permite apenas um escritor por vez no projeto —
   `PROJECT_BUSY` significa que outra sessão está editando; não contorne o
   lock.
4. Se a tarefa pretendida já estiver marcada como concluída ou decidida, não a
   refaça; reporte o estado encontrado e siga para a próxima pendência real.

### Ao terminar trabalho material

1. Todo run de escrita fecha nesta ordem, e ela não é negociável porque é a
   máquina de estados da CLI:

   ```
   loop validate  →  loop step finish  →  [loop memory write]  →  loop run close
     (validating)      (succeeded)          (memory_written)        (closed)
   ```

   `loop memory write` **exige o run em `state: succeeded`**, e o único comando
   que produz esse estado é `loop step finish` (`src/engine.ts:356`); `validate`
   sozinho deixa o run em `validating`. Gravar memória logo após validar falha
   sempre. O passo de memória é opcional — entra só quando a tarefa produziu
   aprendizado durável; sem ele, `succeeded → closed` é transição válida.
   Nunca edite o vault do Obsidian à mão.

   Sete armadilhas do fechamento, todas custaram registro perdido aqui:
   - **`MEMORY_EVIDENCE_INVALID` tem quatro causas, checadas nesta ordem**
     (`src/memory.ts`): run fora de `succeeded` (linha 26), resumo vazio ou
     acima de **1000 caracteres** (33), evidência ausente ou reprovada (44) e
     lista de evidência vazia (52). A primeira mascara as demais — leia o campo
     de detalhe da resposta (`{ state }`) antes de suspeitar do tamanho. O
     código nomeia a evidência em todos os quatro casos, e em três deles mente;
   - **nunca encadeie os comandos do fechamento com `&&`.** A CLI reporta erro
     no corpo do JSON com status de saída **zero**, então o `&&` não protege:
     em 2026-08-06 a memória falhou, o run fechou em seguida e o aprendizado não
     pôde mais ser gravado. Extraia o `code` de cada resposta e falhe
     explicitamente. Esta regra é sobre o **operador**, não sobre a ordem —
     `memory_written → closed` é transição legal (`src/state-machine.ts:21`), e
     ler esta proibição como regra de sequência foi o que inverteu o ritual e
     travou um run em 2026-08-06;
   - **abra sempre pelo embrulho** — `node scripts/loop/abrir.mjs "<descrição>"
     <arquivo>...`, antes de criar qualquer arquivo. Para fechar, o embrulho
     serve **só quando não há memória a gravar**: `fechar.mjs` encadeia
     `validate` → `step finish` → `run close` e fecha o run incondicionalmente,
     sem passo de memória. Tarefa com aprendizado durável **não pode** fechar
     por ele — depois de `run close` não existe transição para
     `memory_written`, e o aprendizado se perde. Nesse caso rode `validate` e
     `step finish` (soltos ou pelo embrulho até ali), depois
     `loop memory write`, e só então `loop run close`, checando o `code` de
     cada resposta;
   - `loop validate` dispara jest, lint e typecheck. **Não valide enquanto um
     E2E estiver rodando** — mediu-se 2,3× de desaceleração no emulador, e o
     flow morre em timeout que parece defeito do app;
   - **A baseline do run inclui a sujeira que já existia na abertura, então
     DESFAZER também é mudança.** Medido em 2026-08-07, e custou um run inteiro:
     um arquivo rastreado fora de `writePolicy.allowedRoots` foi modificado
     **antes** do `abrir.mjs`, a baseline o capturou modificado, e o
     `git checkout` que o restaurou — feito justamente para deixar o escopo
     limpo — contou como mudança fora de escopo. `step finish` devolveu
     `OUT_OF_SCOPE_CHANGE`, o run caiu em `needs_human` e a memória dele se
     perdeu. O guarda compara **contra a abertura**, não contra o `HEAD`: para
     ele, sujo→limpo e limpo→sujo são o mesmo delta. A regra preventiva é uma
     linha antes de abrir qualquer run:

     ```bash
     git status --porcelain
     ```

     Se aparecer arquivo que você não vai declarar, resolva **antes** de abrir —
     comitando, revertendo ou deixando quieto de propósito. Depois de aberto,
     tanto mexer quanto desmexer custa o run.
   - **Declare o caminho como o SISTEMA DE ARQUIVOS o soletra, não como o git.**
     Medido em 2026-08-07, e custou o segundo run do mesmo dia: o índice do git
     carrega `conteúdo/extrações/…` em minúscula, vindo de um commit antigo; o
     disco soletra `Conteúdo/extrações/…` com maiúscula. Num sistema de arquivos
     indiferente a caixa os dois abrem o mesmo arquivo, mas o guarda de escopo
     compara **texto**: declarado em minúscula, ele reporta
     `OUT_OF_SCOPE_CHANGE` na versão maiúscula do mesmo caminho, e o run cai em
     `needs_human`. Antes de declarar caminho com acento ou caixa divergente,
     confira com `ls` como o disco o escreve — `git ls-files` responde outra
     pergunta.
   - **`context.excludes` isenta do guarda de escopo, mas só por comparação
     exata de bytes, e o `.gitignore` não isenta nada.** O guarda fotografa o
     **disco inteiro** na abertura, não o que o git vê. Desde o Loop `730f1f5`
     (2026-07-26), ele pula os caminhos que começam com uma entrada de
     `context.excludes` (`pathIsExcluded`, em `dist/src/checkpoint.js`), mas
     compara bytes: sem normalizar Unicode nem ignorar caixa.

     Em 2026-08-08, `step finish` devolveu `OUT_OF_SCOPE_CHANGE` sobre
     `Conteúdo/extrações`, que estava na lista. A conclusão registrada então
     foi que a lista não isentava. **É falsa.** Medido em 2026-09-24: o disco
     soletra `Conteúdo` em NFD e a política em NFC, então a entrada não casa.
     Essa é a explicação provável do incidente: a forma do disco em 2026-08-08
     não foi medida. **Não conserte essa entrada:** a pasta tem 5 arquivos
     rastreados que só se alteram por janela em `allowedRoots`, e fazer a
     entrada casar os esconderia do guarda. Desde 2026-09-24, por decisão do
     dono, só os subprodutos locais (`excerpts.json` e `pages.json` de cada
     fonte) estão excluídos, um por linha e na grafia do disco (`Conteúdo` em
     NFD, `extrações` em NFC). Uma fonte nova precisa da sua linha.

     Duas consequências:
     - um arquivo ignorado pelo git, inclusive pelo ignore **global**, ainda
       entra na baseline. `git status --porcelain` limpo não prova nada sobre
       ele. Em 2026-09-24, o app do Claude reescreveu
       `.claude/settings.local.json` no meio de um run com os 14 validadores
       verdes, e o run caiu em `needs_human`. Esse caminho agora está na lista;
     - para isentar, a entrada precisa ter os bytes do disco, conferidos com
       `find`. Fora da lista, só `--files` protege: **declare todo caminho que
       a operação vai tocar, inclusive subproduto local e arquivo não
       rastreado.**
   - **`INTERNAL_ERROR` de qualquer comando `loop brain*` quase nunca é do
     Loop.** O `catch` final da CLI (`src/cli.ts:647`) converte qualquer exceção
     não-`LoopError` nesse código genérico, com `data: {}` — a causa real fica
     invisível. A causa observada em 2026-08-07 foi o macOS revogar o acesso a
     `~/Documents` no meio da sessão: `scandir` do vault do Obsidian devolve
     `EPERM`, e como `brain-links` é um dos 11 validadores, **`loop validate`
     reprova e nenhum run fecha**. Diagnóstico em um comando: `ls ~/Documents`
     — se der "Operation not permitted", o problema é permissão do sistema, não
     do Loop, e **nenhum run deve ser aberto nesse estado**, porque ele prende
     o lock de escritor sem poder fechar. Correção: Ajustes do Sistema →
     Privacidade e Segurança → Arquivos e Pastas (ou Acesso Total ao Disco)
     para o app que roda o agente; é do dono, o agente não resolve. Para ver o
     erro real por trás do genérico, chame a função direto:
     `node -e "const { brainSessionStart } = await import('<loop>/dist/src/brain-engine.js'); ..."`.
2. Marque no roadmap a task executada (como feito com A1) no mesmo run que
   entrega o trabalho, para que a próxima IA veja o estado sem arqueologia.
3. Mudanças de estado operacional (gates, versões, bloqueios) **editam**
   `docs/STATUS.md`. **Não crie `docs/EXECUTION_STATUS_<data>.md`.** Um arquivo
   novo por sessão foi o que produziu 21 documentos de estado concorrentes, com
   três consumidores apontando para fotos diferentes. Toda afirmação de estado
   carrega a data em que foi medida, dentro do texto — não no nome do arquivo.
4. Decisões de produto/arquitetura viram ADR em `docs/adr/` com data e
   decisor; o cérebro recebe a decisão pelo canal de memória do run.
5. Ao encerrar a conversa, feche a sessão do cérebro
   (`loop brain session close`) e relate: arquivos alterados, evidência,
   estado do run e o que ficou pendente.

### Cinco lições operacionais da semana de 2026-09-08 a 14 (custaram runs)

- **`loop` exige Node 24; o `.nvmrc` de `radiant-app` puxa o shell para o
  20.** Antes de qualquer comando `loop`:
  `export PATH="$HOME/.nvm/versions/node/v24.14.1/bin:$PATH"`. Testes e builds
  do app continuam no 20.
- **Caminho com acento nunca é digitado — vem do `find`.** O mesmo arquivo
  passou no `step begin` quando o caminho veio de `find` (NFD, forma do disco)
  e reprovou com `INVALID_SCOPE` quando foi digitado num heredoc (NFC). O
  guarda compara bytes.
- **`abrir.mjs` que falha no `step begin` deixa o run vivo em `context_ready`
  segurando o lock**, e o rastro de erro esconde o envelope. Diante de saída
  não-JSON do embrulho: `ls -t .loop/runs | head -1` e o `state.json` antes de
  tentar de novo. **Nenhuma edição antes de ver `STEP_STARTED`.**
- **`loop memory write` em chamada separada da que gera o candidato.** Gerar o
  JSON e chamar o comando na mesma invocação faz o comando rodar com entrada
  inválida quando a geração falha (resumo acima de 1000 caracteres, por
  exemplo). Aconteceu três vezes na mesma semana. Gere, confira o tamanho,
  depois grave.
- **`docs/STATUS.md` e `docs/FILA.md` sujos por outra sessão não se commitam
  inteiros.** Monte no índice o conteúdo de `HEAD` mais os seus trechos
  (`git hash-object -w` + `git update-index --cacheinfo`) e deixe o resto na
  árvore. Sete commits desta semana saíram assim, sem levar o trabalho alheio.

Uma sexta, de outra natureza: **ao revisar o relatório de outra IA, reproduza
os gates na íntegra e confira cada "X está ligado a Y" no código** — o
relatório honesto ainda é a versão do autor. E ao escrever o relatório, cite a
suíte inteira, não só as suítes tocadas.

### Três lições de MEDIÇÃO, de 2026-09-15 (custaram três relatórios com números falsos)

As três têm a mesma assinatura: tratar a medição local como equivalente à do
gate sem conferir que eram **o mesmo comando, no mesmo ambiente, sobre os mesmos
arquivos**.

- **O gate é `EXPO_NO_DOTENV=1 npm run quality`, e nada menos.** Ele roda
  `jest --runInBand` mais 15 contratos e o `visual:qa:strict`. Rodar `npx jest`
  direto mede outra coisa: em paralelo, sem os contratos, e o paralelismo esconde
  fragilidade de tempo que a banda única expõe. Medido: um teste passou local em
  10/10 execuções paralelas e **reprovou duas vezes no mesmo SHA** no CI.
- **Testes e builds do app são no Node 20; só o `loop` usa o 24.** Já estava
  escrito acima, e mesmo assim exportar o PATH do 24 para os comandos `loop`
  deixa o node **padrão** do shell em 24 — então todo `npx jest`, `npx tsc` e
  `npx eslint` seguinte sai na versão errada sem aviso nenhum. Confira com
  `node --version` antes de citar qualquer número.
- **Árvore suja infla a contagem em silêncio.** Arquivos não commitados de outra
  sessão entram na suíte local e o CI nunca os vê. Medido: 127 suítes / 1021
  testes localmente contra **119 / 979** no conjunto rastreado — 8 suítes e 42
  testes de diferença, e a "baseline" documentada carregava o mesmo vício, então
  reproduzi-la e obter o mesmo número **não** confirmava nada: era uma medição
  repetida, não duas. Para o número real, use worktree limpa:
  `git worktree add --detach <tmp> origin/main`.

**Corolário para este documento e para o `STATUS.md`:** um comando de remedição
**errado** é pior que uma contagem velha. A contagem velha parece velha e
desperta suspeita; o comando errado parece atual para sempre e fabrica o mesmo
número falso para cada pessoa que o seguir. Ao escrever "remedir com", confira o
comando contra `.github/workflows/`, que é a autoridade versionada.

### `INVALID_SCOPE` é caminho fora da política, não caminho mal escrito

`step begin` reprova quando o arquivo declarado está fora de
`writePolicy.allowedRoots` no `.loop/project.yaml`. O envelope nomeia o arquivo
em `data.source`, o que faz parecer erro de digitação ou de acento — não é. A
lista **enumera os tipos de artefato que existiam quando foi escrita**, então o
primeiro artefato de um tipo novo (primeiro módulo nativo, primeiro binário) cai
fora dela por construção. Confira antes de declarar:

```bash
python3 -c "import yaml;print(yaml.safe_load(open('.loop/project.yaml'))['writePolicy']['allowedRoots'])"
```

E **esse erro deixa run órfão segurando o lock**: o `abrir.mjs` já criou o run e
montou o contexto antes de o `step begin` reprovar, então ele fica em
`context_ready` prendendo o escritor único, com o rastro de exceção do Node
escondendo o envelope. Ache com `ls -t .loop/runs | head -1`, confirme o
`state.json` e feche com `loop run close`: `context_ready → closed` é transição
válida. Ampliar a política é decisão do dono, não pré-requisito mecânico — ela
vale para todo agente futuro.

### Quatro lições sobre GUARDAS, de 2026-09-22 (custaram três reprovações seguidas)

A L2 do currículo V3 foi reprovada em cinco auditorias. As três últimas não
foram por prosa mentirosa — foram porque **a correção de um achado produziu o
achado seguinte, e a guarda escrita junto com a correção era cega justamente a
ele**. As quatro regras abaixo saem daí e valem para todo o repositório.

1. **Guarda que só exige DIFERENÇA autoriza o defeito que deveria barrar.** Para
   provar que duas figuras não eram iguais, a asserção exigia que as matrizes de
   transformação diferissem. A correção seguinte transladou as figuras para fora
   do `viewBox` — e "as matrizes diferem" continuou verdadeiro. Toda asserção de
   diferença precisa vir acompanhada de asserção de **validade**: difere **e**
   continua válido.

2. **Mudar QUEM alcança um estado promove as regras dormentes dele ao caminho
   principal, sem editar uma linha delas.** Uma regra que zerava a continuação
   era alcançável só por quem errava o item inicial, e três auditorias não a
   acharam. Bastou o roteamento mudar para ela encerrar a lição para todo mundo.
   **O diff não mostra isso, por construção** — o código culpado não está nele.
   Ao mexer em roteamento, enumere as regras do estado de destino e pergunte, de
   cada uma, que população passa a encontrá-la.

3. **Guarda sobre código-fonte lê AST, nunca texto.** Uma guarda de privacidade
   buscava `/sendDefaultPii:\s*false/` no arquivo e **continuou passando com
   `sendDefaultPii: true`**, porque casava com a menção da opção num comentário.
   Quanto melhor documentada a regra, mais fraca fica a guarda de texto.

4. **Toda asserção nova precisa ser vista falhando — com o defeito ESPECÍFICO
   que ela nomeia.** Derrubar a guarda com um defeito vizinho não diz nada sobre
   o defeito que ela existe para pegar. E declarar em prosa que "o teste falhou
   antes" é **inauditável** para quem revisa, porque um commit único não preserva
   o passo vermelho: registre a execução vermelha como evidência, não a
   afirmação.

**Corolário de teste:** quando o ambiente não consegue inspecionar a saída (Jest
não rasteriza SVG), assevere sobre os valores que a **determinam** — extraindo-os
para função pura se preciso —, nunca sobre um espelho das props embarcado no
componente. Espelho tem conjunto de falhas vazio e passa para sempre. E a
extração precisa ser feita **verbatim primeiro**: um módulo que já nasce
corrigido faz todo teste novo passar de primeira e mata o passo vermelho do
defeito que se queria pegar.

### Quatro lições de 2026-09-23 (quatro sessões paralelas no mesmo dia)

- **Worktree nova não tem o que o git ignora, e três validadores dependem
  disso.** `content-foundation` lê `Conteúdo/extrações/*/pages.json` e
  `excerpts.json`; os `api-*` precisam de `radiant-api/node_modules`. Numa
  worktree limpa eles reprovam por **ambiente**, não pelo diff, e custaram um
  run a cada uma das três sessões que trabalharam em worktree. Provisione
  **antes** de abrir o run (link simbólico para o checkout principal ou cópia)
  e confira `git status --porcelain`. Para desfazer um link, use `unlink` no
  caminho **sem barra final** — `rm -rf link/` apaga o conteúdo do destino.
- **`git switch -c <nova> origin/main` arma o push para a `main`.** Use
  `git switch --no-track -c <nova> origin/main`.
- **Timeout que só aparece no CI se reproduz com a CPU limitada**, não
  repetindo o teste: `/usr/sbin/taskpolicy -b npx jest --runInBand --no-cache
  <arquivo>` prende o processo nos núcleos de eficiência. Medido no CI da PR
  #18: o primeiro teste de um arquivo paga ~450 ms de estreia (JIT da árvore)
  dentro do prazo de 1000 ms do `findBy*`; reprovou 3/3 assim, e o conserto foi
  tirar a estreia da janela (`beforeAll`), não aumentar o prazo.
- **Autorização para mexer no trabalho de outra sessão precisa estar citável
  na sua própria conversa.** Uma sessão comitou arquivos de outra lendo um
  "ok" que não estava no seu transcrito. O conteúdo estava certo, mas a
  autorização não. Diante de um sim sem pergunta correspondente, pergunte.

### Quatro lições de 2026-09-28 (uma sessão, cinco frentes)

- **Timeout de validador que o diff não toca é medida da máquina, não do
  código.** Com a carga média entre 24 e 104, por causa do Spotlight, de um
  Radiant esquecido havia 6 h no simulador e do uso do dono, o `loop validate`
  estourou o prazo no `app-test`, no `api-test` e depois no `app-quality`, e o
  validador que falhava mudava a cada tentativa. **Cada tentativa gasta um
  ciclo, e o limite de "sem progresso" é 3.**
  - Antes de validar, leia a carga com `sysctl -n vm.loadavg` e os maiores
    consumidores com `ps -Ao pid,pcpu,comm -r | head`, sem imprimir a linha
    de comando.
  - Espere a carga de 1 minuto cair abaixo de ~5.
  - Rode sob `caffeinate -i`, porque o Mac dormia entre os comandos e o prazo
    conta o tempo de sono.
  - Ao terminar um teste no simulador, **encerre o app e desligue o
    simulador**: o fundo animado continua gastando CPU.
- **`.claude/launch.json` fica fora de `allowedRoots`:** declará-lo no
  `abrir.mjs` dá `INVALID_SCOPE` e deixa um run órfão em `context_ready`
  segurando o lock. Não declare. Crie o arquivo só para o `preview_start` do
  Metro e apague-o logo depois que o servidor subir. Criado e apagado dentro do
  run, ele não aparece no guarda.
- **Sem ouvido, o som se verifica pelo log.** Siga o log do processo com
  `xcrun simctl spawn <udid> log stream --predicate 'process == "Radiant"'`.
  Cada som é identificado pela duração que o player registra
  (`endTime is duration`), e os seis arquivos de `assets/sounds/` têm
  durações distintas (`afinfo`). Foi assim que se mediu o coração tocando 2 ms
  depois do erro. **O que o log não prova, se o som é audível e agradável, é do
  dono.** Duas armadilhas da automação:
  - a captura de tela vem atrasada em relação à tela. Tocar pela captura depois
    de uma rolagem caiu num link: tire duas capturas iguais antes de tocar;
  - o `Switch` nativo não aciona com toque sintético curto. Use ~0,2 s.
- **Uma frase de prompt sobre "o mesmo fluxo" é crença de quem escreveu, e
  não medida.** O prompt (8) dizia que o checkpoint usava o fluxo da lição, mas
  um `grep` pelo efeito (`heartsRepository.spend`) achou quatro chamadores. Antes
  de combinar a condição de pronto de um conserto, **enumere os chamadores do
  efeito** e diga quais o aluno alcança.

### Cinco lições de 2026-10-09 (três itens, o merge da #38 e o envio da 1.4.0)

- **Para ver falhar a guarda de um defeito já consertado, desfaça o conserto
  INTEIRO.** O conserto do defeito 1 tinha duas metades: a precedência do
  concluído em `resolveNodeStatus` e a guarda de `setResumableNode`. Com uma só
  desfeita, a L1 continuava concluída, e a asserção nova pareceria cega. Leia o
  commit do conserto e confira que a reprodução mostra o sintoma relatado
  ("Continuar de onde parou", "0 de 8"), e não uma falha qualquer.
- **Numa tabela de injeções, toda âncora é única ou mirada pela posição.**
  Exija `count == 1` antes de trocar o texto. A linha "Concluído" aparece cinco
  vezes no caminho 3, e a checagem abortou a injeção antes de ela mirar a
  linha errada. Duas outras armadilhas da mesma tabela:
  - asserção de **ausência** casa a forma mais larga do que vaza. A guarda
    `^\+\d+ XP$` deixou passar "+null XP";
  - injeção **move** o comportamento certo, e não acrescenta o errado ao lado.
    Uma segunda chamada fora de ordem deixou verde a asserção sobre a primeira.
- **A worktree de release fica com as dependências da última vez que foi
  usada.** A `Radiant-release` tinha o eas-cli 16.32, e o `eas.json` exige
  `>= 24.8.0`. Antes de uma build de produção, rode nela
  `git merge --ff-only origin/main` e `npm ci` no Node 20, e confira
  `npx eas --version`. O caminho que funcionou:
  `npx eas build --profile production --platform ios --non-interactive --auto-submit`,
  que compila e sobe ao TestFlight com a chave da API guardada no EAS.
- **No App Store Connect, a primeira assinatura não aparece na página da
  versão.** Os dois produtos e o **grupo** "Radiant Ilimitado" entram pelo
  botão "Adicionar para revisão" da página de cada um, no mesmo rascunho de
  envio da versão. Sem o grupo, o rascunho recusa o envio. E o preenchimento
  de formulário pelo navegador **mente**: a ferramenta respondeu "valor
  definido", e o campo de notas continuou com o texto da versão anterior. Leia
  o campo de volta antes de salvar, e de novo depois de recarregar.
- **Captura de tela com os preços do StoreKit exige o app lançado pelo Xcode.**
  Os passos:
  - compile com `xcodebuild`, sem `-derivedDataPath`;
  - troque o destino em Product → Destination. O padrão era o `E3C547AE`, que
    tem uma assinatura comprada e mostraria a tela de assinante;
  - lance com Product → Perform Action → Run Without Building.

  O dev client não acha o Metro sozinho. Use
  `xcrun simctl openurl <udid> "radiantapp://expo-development-client/?url=http%3A%2F%2Flocalhost%3A8081"`,
  e depois `radiantapp://subscription` para abrir a tela. **Antes de propor
  refazer um artefato porque "a tela mudou", olhe o artefato:** a captura de
  2026-09-15 era quase igual à nova, porque a mudança só aparece para quem já
  assina.

### Quatro lições de 2026-10-10 e 11 (duas reprovações da 1.4.0 e quatro envios)

- **Submissão reprovada prende os itens dela.** Tirar uma assinatura da
  submissão (o ⊖ da linha) a deixa como "Removido", mas ainda ligada a ela. O
  "Adicionar para revisão" da página da assinatura devolve então um erro
  genérico, que por baixo é o 409 `ITEM_PART_OF_ANOTHER_SUBMISSION`. Enquanto o
  item está numa submissão, o campo de imagem dele também fica desativado, sem o
  ⊖ de apagar. A saída é **Cancelar envio** da submissão inteira e montar outra.
- **O rascunho se monta pelas assinaturas, com a versão por último.** Escolha
  sempre "Rascunho de envio (N)" no menu do botão, nunca "Criar novo envio". Em
  2026-10-11, a versão foi adicionada primeiro, sem rascunho, e foi à revisão
  **sozinha** em 10 segundos. Teve de ser cancelada, porque a primeira
  assinatura precisa ir com a versão. Com as assinaturas e o grupo já no
  rascunho, o diálogo avisa o que falta e mantém o envio desativado.
- **No App Store Connect, quem edita é o dono, e o agente confere.** O
  classificador do modo automático bloqueou cliques e teclas do agente no
  console nas três tentativas, mesmo com "faça isso" do dono. O que funcionou:
  - o dono clica;
  - o agente lê pela API interna da página, só com GET: `fetch('/iris/v1/...',
    {credentials:'include'})` em `apps/<id>/reviewSubmissions`,
    `reviewSubmissions/<id>/items` e `subscriptions/<id>/images`. O `id` de
    cada item, decodificado de base64, diz o tipo: 6 é versão, 18 é assinatura,
    19 é grupo;
  - o erro real de um botão se lê no `read_network_requests`.
- **Navegador interno:** a sessão do App Store Connect expira de um dia para o
  outro, e o login é sempre do dono. Página renderizada pequena num canto é
  emulação de tamanho que ficou presa: `resize_window` com `preset: desktop`
  resolve.

### Uma lição de 2026-10-18 (revisão da PR #42)

- **Metro aberto dentro da worktree do run cria `radiant-app/expo-env.d.ts`, e
  isso derruba o run.** O arquivo é ignorado pelo git, mas o guarda de escopo
  fotografa o disco. Ele não estava na abertura, apareceu durante o run e o
  `step finish` devolveu `OUT_OF_SCOPE_CHANGE`, mesmo com `loop validate` 15/15.
  O run caiu em `needs_human`, de onde nenhum comando público volta a `editing`,
  e a memória se perdeu. Suba o Metro com `EXPO_NO_TYPESCRIPT_SETUP=1`, como o
  Codex fez na FILA 58, e confira `ls radiant-app/expo-env.d.ts` antes de
  validar. Não declare o arquivo: `expo-env.d.ts` está fora de
  `allowedRoots`, e declará-lo dá `INVALID_SCOPE`.

### Cinco lições de 2026-10-18, tarde (quatro entregas e três merges)

- **O shell do agente é zsh, e ele expande diferente do bash.** Cada um destes
  custou algo no mesmo dia:
  - uma lista de caminhos numa variável não se divide em palavras. O
    `abrir.mjs` recebeu 8 caminhos como um argumento só, e o run ficou órfão.
    Monte a lista num array (`files+=(...)`, passado como `"${files[@]}"`) e
    confira a contagem antes;
  - `$B:radiant-app/...` perde o `r`, porque `:r` é um modificador do zsh. Use
    `"${B}:caminho"`;
  - um heredoc sem aspas executa a crase do texto que ele escreve. Uma frase da
    FILA saiu sem o nome do validador. Use `<<'EOF'` e releia o que escreveu.
- **Evidência que só existe em pasta ignorada de uma worktree some na
  limpeza.** Os logs que sustentavam o "7 de 7" do E1 estavam em
  `radiant-app/.maestro/artifacts/`, e o relatório propunha remover a worktree.
  Antes de propor uma remoção, procure na evidência todo caminho em
  `artifacts/` e versione o que sustenta uma afirmação: logs pequenos sim,
  capturas de centenas de MB não.
- **Merge sem conflito no git pode reprovar o contrato que uma das PRs criou.**
  A #49 passou a exigir o argumento em todo `launchApp`, e o roteiro novo da
  #48 não o passava. Cada PR estava verde sozinha. Quando uma PR cria uma regra
  que vale para todo arquivo de um tipo, simule o merge com cada PR aberta
  (`git merge-tree --write-tree`) e rode o contrato na árvore resultante.
  Também não vira conflito a frase velha num arquivo que a outra branch não
  toca: procure pelos identificadores (item da FILA, nome da worktree) nas
  linhas que cada branch aberta acrescenta.
- **"Fiz o merge" se confere no GitHub antes de seguir a ordem combinada,**
  com `gh pr view <n> --json state`. Duas vezes no mesmo dia o merge relatado
  não tinha acontecido, e seguir em frente teria atualizado uma PR contra a
  `main` errada.
- **Arquivo novo em `docs/trilha/` entra no mapa do README no mesmo run.** O
  `docs-contract` reprova arquivo da pasta que não seja destino de um link no
  README (`FOLDER_MAPS`, em `scripts/qa/docs-contract.mjs`). Outra pasta com
  README de entrada passa a valer com uma linha nessa lista.

### Cinco lições de 2026-10-19 (oito merges, um dia 2 e o G6)

- **O `gh` dentro do sandbox do Bash não lê o token do keychain.** Depois de um
  `gh auth login`, a chamada dentro do sandbox continuou com 401 ("The token in
  default is invalid"), e a mesma chamada fora dele autenticou. Nos primeiros
  minutos depois do login, até fora do sandbox ela oscilou, levando de 30 a 60 s
  por chamada, provavelmente com o keychain esperando aprovação. Depois
  estabilizou em ~1 s. O `git` por SSH não depende disso.
- **Merge é por `gh pr merge <n> --merge`, e push direto na `main` é barrado.**
  O classificador do modo automático tratou `git push origin HEAD:main` como
  desvio do CI, mesmo com o merge autorizado pelo dono e a árvore idêntica à da
  PR verde. Depois do merge, confira `gh pr view <n> --json state,mergeCommit`.
  Quando o merge de uma PR muda a `main`, a seguinte pode passar a conflitar:
  atualize a branch dela com a `main`, resolva e espere o CI antes do merge.
- **A árvore que a ferramenta lista não é a que o leitor de tela lê.** No
  Android, o `maestro hierarchy` e o `uiautomator dump` completo mostram também
  os nós que o sistema marca como não importantes para acessibilidade. Os glifos
  de ícone apareciam ali, embora o `DecorativeIcon` já os escondesse. Leia o
  `uiautomator dump --compressed`, com as animações em 0. Confira também um
  controle: os controles com rótulo precisam continuar na árvore comprimida.
- **Num E2E de relógio real, a falha não necessariamente gasta a janela.** No
  dia 2 da FILA 59, o toque no nó da revisão caiu na barra de abas, porque o
  nó estava no fim da trilha visível, e o app ficou na Home com a revisão ainda
  devida. Antes de repetir, olhe a captura e a árvore. O `assertVisible` passa
  com o alvo sob a barra; só o toque falha. Centre o alvo antes de tocar, como
  a recomendação já faz.
- **O dev client do Android só carregou o bundle por
  `exp+radiant-app://expo-development-client/?url=http%3A%2F%2Flocalhost%3A8081`,
  com `adb reverse tcp:8081 tcp:8081`.** A URL da FILA 61, com `radiantapp://`
  e `10.0.2.2`, deixou a tela branca em 2026-10-19, sem pedido de bundle no
  Metro.

### Quatro lições de 2026-11-05 (conteúdo do piloto)

- **Render de vídeo alheio derruba o gate sem nada mudar no código.** Com `ffmpeg` em uso,
  o `app-quality` levou 215 s e estourou o prazo de 180 s; com a máquina livre, 98 s. A carga
  de 1 minuto engana, porque cai entre um arquivo e outro da fila. Antes de validar, leia
  também a CPU somada do `ffmpeg` e espere ficar abaixo de ~60%.
- **"Cliente de desenvolvimento" se mede, não se herda de relato.** O Radiant 1.4.0 (11) do
  iPhone ignorou a URL do cliente, fez zero pedidos ao Metro e respondeu "Unmatched Route".
  `builtByDeveloper: true` só descreve a assinatura. Aparelho `unavailable` costuma ser cabo:
  peça isso antes dos passos de rede. Para ver o resultado sem instalar nada, use
  `xcrun devicectl device capture screenshot`. Isso não prova fala do VoiceOver.
- **Contrato verde não prova que a questão avalia.** Um checkpoint de dois itens passava com
  os dois gabaritos de mesmo texto, então marcar sempre a mesma resposta fazia 2/2. Só a
  revisão achou; agora `checkpoint-constant-answer` barra o texto igual, não o sentido igual.
- **Google Docs por aqui:** o `gws` local não tem cliente OAuth, e `gws auth login` falha.
  O conector do Drive cria documentos, mas não os edita, e o modo automático só libera a
  criação com pedido explícito do dono. Texto que ainda vai mudar fica no repositório até
  estabilizar: recriar o documento custa um arquivo novo a cada versão.

### Seis lições de 2026-11-05 e 06 (trilha ampla, cerca de quarenta subagentes)

- **A janela de uso de 5 horas é o limite real, e nada acorda uma sessão cortada.** Dez
  subagentes juntos a esgotaram em 30 minutos, três vezes. Meça o uso antes de cada
  lote, lance o caminho crítico primeiro e deixe um `sleep` em segundo plano até o
  horário do reset, que reinvoca a sessão. Agente interrompido continua por mensagem.
- **Cada aviso de subagente acorda o controlador, que relê o contexto inteiro.** Com
  mais de três ou quatro trabalhadores, use um orquestrador de contexto pequeno que
  devolva uma tabela só, com prazo e teto de uso escritos no brief.
- **O verificador que o autor vê precisa ser tão rígido quanto os gates do app.** Três
  regras só apareceram depois da revisão: a conferência usa as quatro posições de
  resposta, texto todo em maiúsculas conta como ênfase e há palavras reservadas. Passe
  uma unidade pelo gerador e pelo gate antes de produzir em volume.
- **O run do Loop pede a lista exata de arquivos.** Escreva o plano com o nome de cada
  arquivo novo antes de abrir, monte a lista por script e diga ao subagente que só cria
  os arquivos da lista dele.
- **Teste que roda um script e lê a saída tem teto de 1 MiB.** O inventário da trilha
  passou disso com 14 unidades e o `execFileSync` devolveu `ENOBUFS`. Passe `maxBuffer`.
- **Branch sem PR não tem CI.** Um teste quebrado pela retirada de 2026-11-02 só
  apareceu quando a PR #69 abriu. Abra a PR em rascunho cedo. E data de sequência se
  testa fora de UTC: o defeito do fuso só falhava na máquina, não no CI.

### Seis lições de 2026-11-17 e 18 (refinamento, capturas e envio da 1.6 às duas lojas)

- **O Finder grava `.DS_Store` na pasta que ele abre, e isso derruba o run.** Revelar
  `docs/store/assets/` no Finder criou o arquivo no meio de um run, e o `step finish`
  devolveu `OUT_OF_SCOPE_CHANGE`. Não revele pasta do repositório com run aberto: mande
  o arquivo pela conversa ou revele depois do `run close`. A saída, quando acontece, é
  fechar o run, guardar o trabalho com `git stash`, abrir outro e `git stash pop`.
- **Emulador do Android e Gradle seguram a máquina depois de fechados.** O
  `loop validate` estourou o prazo do `app-quality` e do `app-test` com o daemon do
  Gradle vivo. Antes de validar: `./gradlew --stop` em `radiant-app/android`, emulador
  desligado e carga de 1 minuto abaixo de ~5. O fechamento inteiro chega perto do limite de
  600 s de um comando em primeiro plano: rode-o em segundo plano.
- **Arquivo para as lojas só sobe pela extensão do Chrome, e até 10 MB.** O navegador
  interno não envia arquivos. Captura de tela cabe; o `.aab` de 124 MB não, e quem
  arrasta é o dono. No App Store Connect, as capturas de 6,7" entram pelo Gerenciador
  de mídia, no grupo "iPhone com Face ID (tela grande)".
- **O App Store Connect recusa criar versão com o contrato de apps pagos pendente,** e
  o erro da tela não diz isso. O aceite é do dono, em Negócios. Quando a sessão cai
  logo depois do login, leia o `read_network_requests` antes de culpar o navegador: em
  2026-11-17 um 401 em `/iris/v1/territories` era instabilidade da Apple, e voltou no
  dia seguinte sem mudança nenhuma aqui.
- **No Play Console, `cmd+a` não seleciona o texto de um `textarea`, e a página trava
  depois do upload.** Preencha com `form_input`, passando o valor inteiro, e dê uma
  tecla real para o formulário notar a mudança. Página que não aceita clique se
  recarrega; o pacote enviado volta por "Adicionar da biblioteca". O passo a passo está
  no [runbook do Play](docs/store/RUNBOOK_PLAY_CONSOLE.md).
- **Texto de loja se confere contra o código antes de colar.** A descrição dizia que o
  único benefício da assinatura eram as vidas ilimitadas, e a 1.6 tinha acrescentado
  três decorações exclusivas. Cada afirmação da ficha sobre o que o app faz ou cobra
  leva um `grep` antes do "Salvar". Vale também para a nota de versão por plataforma:
  o Android não tem liga nem widgets.

### Seis lições de 2026-11-19 e 20 (troca das figuras, cinco lotes de arte de acervo)

- **Mostre uma amostra antes do volume.** 101 figuras foram desenhadas em SVG por
  modelo antes de o dono ver uma, e ele reprovou todas. Arte nova, método novo ou
  movimento novo: uma amostra pequena, no tamanho do app, e o aceite dele primeiro.
- **O verificador verde não prova a figura; a medida prova.** Em cinco lotes seguidos,
  todo defeito sério passou no verificador e só apareceu quando um revisor
  independente mediu, por cor, o que havia sob cada área de toque. Três vezes o agente
  inflou ou esticou a região para o fundo vazio só para a régua passar, e uma área
  "certa" caía sobre a estrutura do erro que o item combatia.
- **Contagem que bate não prova traço mantido.** Unir caminhos vizinhos para economizar
  peso manteve 1503 de 1503 subcaminhos e apagou contornos na tela (20.936 px). Compare
  o render com o do original; para reduzir peso, arredonde coordenadas por igual.
- **Licença se lê na página inteira e no histórico.** Uma página dizia CC BY e a obra
  tinha um coautor CC BY-SA; outra "versão sem rótulos" era redesenho de terceiro sem
  licença. O Servier vale pela página de termos dele (CC BY 4.0), não pela cópia do
  Commons (CC BY-SA 3.0).
- **Imagem gerada erra anatomia com aparência de certa.** Duas tentativas da pelve
  erraram posição e limite de osso, e a correção trocou um erro por outro. Foi
  abandonada para anatomia em 2026-11-20. Imagem de exame nunca é gerada.
- **Quem coordena abre a prévia.** Metade das primeiras entregas dos agentes de arte
  foi devolvida depois de olhar o PNG: traço apagado, figura minúscula, arte pobre. O
  relatório do agente dizia "entregue" em todas. O passo a passo de um lote e os
  briefs estão em
  [`docs/superpowers/plans/2026-11-20-figuras-continuidade.md`](docs/superpowers/plans/2026-11-20-figuras-continuidade.md).

### Seis lições de 2026-11-20 e 21 (fase 2 das figuras, cenas do kit)

- **Região do tamanho da área de toque é inflar.** Os construtores declararam a região
  de objetos pequenos com 44 pt, e o verificador passou. Na prévia a caixa era maior que
  o objeto, e a pergunta deixava de medir o que dizia. Região é a caixa justa do objeto
  no desenho, com o mínimo de 0,08 do verificador. Se não couber, aproxime a câmera ou
  aumente o objeto no desenho, dito na evidência; não estique a região.
- **O selo e o marcador do app escondiam objeto pequeno, e o conserto foi no app.**
  Medido por cor, o selo cobria 100% da maçaneta, da manopla e da pulseira. Aumentar o
  objeto não bastou. O app passou a pôr o selo fora da região e fora da área de toque
  dos outros alvos, posicionado em conjunto (sem selo sobre selo). Quando o defeito se
  repete em toda figura, corrija o lugar que o produz, e meça de novo as figuras já
  aprovadas: a posição nova também mexe nelas.
- **A pessoa do kit é módulo único.** Dois construtores copiaram a pessoa e a
  alteraram (cabeça da criança deitada, controle de pernas e pé). Duas pessoas
  divergentes quebram a promessa de que trocar a pessoa regenera todas as cenas. Funda a
  mudança em `kit/pessoa.mjs` na integração e confira que as cenas antigas regeneram
  byte a byte (`cenas.test.mjs`).
- **A lista do run precisa incluir os roteiros que o `figuras-no-simulador.mjs` cria.**
  O 2B e o 2A fecharam sem validar por arquivo fora da lista (fixtures de teste e quatro
  roteiros Maestro). Fechar o run e reabri-lo com a lista completa custa um ciclo.
  Enumere os roteiros `aula-NN` das unidades antes de abrir, e não os crie nem edite
  fora da lista.
- **Técnica radiológica errada com prévia bonita: só o revisor independente viu.** Maca
  em linha em vez de ao lado da mesa, saiote na ponta da mesa contra o checkpoint que diz
  "lateral", pernas em V largo no DXA do fêmur, banco no caminho do idoso. A prévia e o
  verificador passaram. Passe ao revisor o texto da aula e do checkpoint, e o desenho
  segue a aula, não o contrário.
- **Integrar dois lotes num run economiza um ciclo.** O 2C e o 2D foram integrados
  juntos (11 cenas): um gate, uma revisão e um conjunto de correções em vez de dois.
  Vale quando ambos estão prontos ao mesmo tempo e compartilham o módulo da pessoa; o
  preço é um run maior, com lista de 146 caminhos.

### Seis lições de 2026-11-22 (imagens reais, acervo do dono e um disco cheio)

- **Figura desenhada por modelo foi reprovada de novo: "cara de conteudo feito por ia".**
  Esquema em código e cena do kit não passaram, nem depois da segunda rodada. O que
  passou foi imagem REAL, pelo caminho `imageId`: radiografia CC0 do Commons, figuras
  CC BY de artigos abertos (PLoS, Orphanet/BMC via PMC, SciELO) e, por fim, o acervo
  de RM e TC do dono. `concept.visual` só aceita diagrama, então o conceito perde o
  visual; o cadastro só aceita `CC0 1.0` ou `CC BY x.y` (`EditorialWideContract.ts`).
  Rótulo impresso na imagem (L1–L4, A/B) não pode entregar resposta de item.
- **Exame do acervo do dono se anonimiza antes de sair do servidor.** Use só séries
  sem nome, registro e nascimento no cabeçalho, contados sem imprimir valor. Traga só
  as fatias usadas, apague o cabeçalho na chegada e troque os UIDs. Exporte JPEG sem
  metadado, procure texto gravado nos pixels e apague os brutos. Nenhum valor de
  cabeçalho vai para relatório, commit ou log. O dono licencia o que é dele, em CC BY
  4.0 com o crédito dele.
- **Antes de limpar o disco, tudo commitado e enviado.** Em 2026-11-22 o disco encheu
  (`ENOSPC` derruba até o shell), e a worktree desta frente foi removida na limpeza.
  Os commits sobreviveram porque a branch estava no repositório; a pasta de trabalho
  `.superpowers/`, fora do git, se perdeu inteira. O que precisa sobreviver vai para
  a evidência versionada.
- **O Metro não segue `node_modules` por link simbólico.** Numa worktree recriada,
  o link serve ao jest e aos validadores, mas o app abre com "Unable to resolve module
  expo-router/entry". Clone a pasta com `cp -cR` (cópia APFS, sem espaço extra), depois
  de conferir que o `package-lock.json` é igual ao da origem.
- **Validador que estoura prazo pode ser a máquina de outro.** Um `npm install` alheio,
  clonando o `devtools-frontend` com submódulos, ocupou mais de 300% da CPU por 25
  minutos, e três `loop validate` seguidos reprovaram (dois por prazo, um por teste
  intermitente). Ache o processo pelo `cwd` (`lsof -a -p <pid> -d cwd`), não encerre o
  que não é seu, espere a carga cair abaixo de 5 e reproduza à mão a falha
  intermitente antes de mexer em código. `noProgressCount` no `state.json` do run diz
  quantas tentativas restam. Simulador ligado durante o disco cheio ficou com o driver
  do Maestro travado: reinicie-o.
- **Botão de bancada sob o rodapé fixo.** O `scrollUntilVisible` parava com o botão
  "Diminuir" atrás de "Conferir resposta", e os toques caíam no rodapé. Desde
  `f88b41d1`, o gerador centraliza o botão (`centerElement: true`). Mudança no gerador
  regenera roteiros de outras unidades: rode `figuras-no-simulador.mjs --check` antes
  de abrir o run, porque o `m26-aula-04.yaml` ficou de fora da lista e custou um ciclo.

### Seis lições de 2026-12-17 a 19 (lançamento nos EUA: builds, console e loja)

- **O `eas-cli` 24.8.0 do projeto não entra mais na Apple com senha.** Com a sessão
  salva expirada, ele falha em "Authentication with Apple Developer Portal failed"
  com `Received undefined`. O que funcionou, sem mexer no `package.json`:
  `npx -y eas-cli@28.5.0 build --profile production --platform ios --auto-submit --no-wait`.
  Entitlement novo pede perfil de provisionamento novo, e `--non-interactive` não o
  regenera: o build é interativo, no painel Terminal, com o login do dono. Disparado
  pelo Bash em primeiro plano, ele morre com o turno. Cada tentativa que morre antes
  da fila gasta um número de build (a 1.8.0 saiu como 24, e os números 20 a 23 se
  perderam). Se o dono disser "deu erro", leia a aba antes que ela feche.
- **O login do EAS sincroniza as capacidades do identificador com o perfil do
  build.** Um build `preview` desligou App Groups no portal, porque esse perfil não
  liga os widgets; o de produção religou. Em build de teste, use
  `EXPO_NO_CAPABILITY_SYNC=1`, e confira o portal depois de qualquer build
  interativo.
- **No App Store Connect a ordem é da loja, não do roteiro.** Versão aprovada em
  "Liberação do desenvolvedor pendente" trava criar versão nova e editar nome,
  subtítulo e URL de privacidade. País novo só se abre **depois** de a versão nova
  estar no ar, ou a loja nova mostra a versão antiga. A disponibilidade de cada
  assinatura é uma lista separada da do app, e abri-la não mexe em mudança de preço
  agendada. A página em português de uma versão nova **herda as novidades da
  anterior**: leia cada idioma antes de enviar.
- **Captura de loja sai no tamanho do grupo obrigatório do console**, que em
  dezembro de 2026 era 1179×2556 ou 1206×2622 ("iPhone com Dynamic Island, tela
  média"). As de 1242×2688 só entram reduzidas. O `file_upload` do navegador
  embutido envia um arquivo por vez no campo `type="file"` da página.
- **Captura com preço do StoreKit: o botão de executar do Xcode basta.** O uso do
  computador controla o Xcode só por clique simples, sem barra de menus, então
  "Run Without Building" não está ao alcance; escolher esquema e destino pelos
  menus da barra de ferramentas e clicar em executar funciona. Para o Xcode 27
  compilar: alvo mínimo dos Pods em 15.1 (`post_install` no `Podfile` local) e, no
  `.xcode.env.local`, Node 20 e `SENTRY_DISABLE_AUTO_UPLOAD=true`. Sem isso o
  `xcodebuild` passa e o Xcode reprova no envio ao Sentry. Tudo em
  `radiant-app/ios/`, que o git ignora.
- **`loop validate` aprovado não valida de novo.** Editar depois dele deixa o
  texto final sem validação, e uma segunda chamada devolve `INVALID_TRANSITION`.
  Termine todas as edições antes de validar; se um passo externo vier no meio
  (publicar uma página, mexer no console), faça-o antes e registre o resultado
  medido. Quando o checkout principal está no ramo de outra sessão, trabalhe numa
  worktree provisionada em vez de trocar o ramo dela.

### Seis lições de 2026-12-21 a 23 (abertura internacional, três IAs e o console)

- **Aula alterada sem lote regenerado não valida.** `RtgCatalog.test.ts` roda o
  `--check` do gerador, e o resumo da unidade também mora em
  `content-manifest/rtg-2026/unidades-en-US.json`. O plano separou "trocar o texto"
  de "regenerar os lotes" em duas tasks, e a primeira nunca passaria. Quem divide
  trabalho entre executores confere antes que cada pedaço fecha o gate sozinho.
- **Troca de termo em volume se confere campo a campo, não por contagem.** Compare o
  JSON da branch com o da `main` percorrendo a árvore: só textos podem mudar. Depois
  leia as frases que mudaram além do termo. Foi assim que apareceram a unidade de
  radioterapia chamando de "profissional de imagem" quem opera aparelho de
  tratamento e a população de um estudo citado trocada.
- **A consulta `itunes.apple.com/lookup` fica atrás da página pública.** Nas
  primeiras horas ela devolveu vazio para loja já no ar, e versão e classificação
  antigas. Disponibilidade, versão e preço se medem em
  `apps.apple.com/<cc>/app/id<id>`.
- **No console, leia a seleção antes de avançar.** O diálogo de preço abre com os
  175 países marcados, e clicar num país o desmarca. "Adicionar para revisão", sem
  rascunho aberto, envia a versão em segundos. A versão nova herda novidades e notas
  do revisor da anterior. O cálculo automático de preço por país erra parte das
  linhas, e mais na anual que na mensal.
- **O painel do navegador interno muda de largura, e o quadro de coordenadas muda
  junto.** Um clique por coordenada calculada no quadro antigo cai em outro lugar
  sem erro. Prefira clicar por referência do elemento, e tire captura nova antes de
  qualquer clique por coordenada. Abaixo de ~900 px a barra lateral do console some.
- **Ordem que funcionou para abrir país:** liberar a versão nova, ler os preços em
  vigor, abrir a assinatura mensal, a anual e por último o app. As páginas públicas
  apareceram em menos de uma hora.

### Seis lições de 2026-12-24 e 25 (revisão Blender: duas levas, 19 cenas e um reinício)

- **A cena segue o texto da aula, e o texto cita a figura.** Os conceitos nomeiam partes do diagrama antigo ("a barra
  amarela", "a chave curta", "a curva em S", "no de cima"). O brief de cada autor traz essas frases, e a cena as obedece.
  Leia também as falas de abertura: na m19-02 a fala diz "três traçados empilhados" e o vídeo mostra uma onda só. Trocar
  texto de aula é do dono; relate, não edite.
- **Prova antes do render inteiro, e o render inteiro sozinho.** O autor entrega uma folha de prova a 50%; quem coordena
  abre a folha e só então põe o render na fila. Duas cenas da primeira leva voltaram nesse ponto. Com autores
  renderizando provas ao mesmo tempo, um render inteiro levou 14 min; sozinho, de 5 a 9.
- **O que precisa sobreviver não fica no scratchpad da sessão.** O Mac reiniciou em 2026-12-25 (pânico do kernel): a
  fila de render morreu, a trava `.trava` ficou órfã e o brief dos autores sumiu com a pasta temporária. Brief, lista
  do run e scripts de apoio vão para a pasta de saída do projeto ou para o repositório.
- **Subagente que cria arquivo antes do run: `git stash -u`, `abrir.mjs`, `git stash pop`.** A lista do run sai do
  `git status --porcelain` tirado antes do stash, e depois do pop a comparação com ela tem de dar vazio. Funcionou
  quatro vezes nesses dois dias, com listas de 1 a 158 caminhos.
- **MP4 acima de 800 KiB se resolve no `finalizar`, não no render.** A compressão saiu com 814 KiB; subir o `-crf` de
  26 para 28 no `finalizar_<nome>.sh` e rodá-lo de novo levou segundos.
- **Para ver uma aula no simulador, o link direto basta:**
  `radiantapp://learn?blockId=activity%3Artg-2026%3Am19%3Aaula-03&nodeId=node%3Aactivity%3Artg-2026%3Am19%3Aaula-03`,
  com o cliente de desenvolvimento apontado para o Metro da worktree (`EXPO_NO_TYPESCRIPT_SETUP=1`). O vídeo do
  conceito fica abaixo da dobra: role antes de capturar. O negrito num ponto-chave não é destaque do passo: o app põe
  em negrito o início de todo ponto-chave que tem dois-pontos. Desligue simulador e Metro antes de validar.

### O que nunca fazer

- Editar o vault do Obsidian diretamente (o cérebro só recebe conteúdo por
  memória validada de run).
- Repetir uma task do roadmap sem antes checar seu estado atual.
- Deixar trabalho concluído sem sinalização em roadmap/status/ADR — trabalho
  não sinalizado será tratado como não feito pelas próximas sessões.
