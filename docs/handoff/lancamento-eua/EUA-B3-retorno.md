# EUA-B3 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — EUA-B3 entrega os 4 documentos legais em inglês americano prontos para revisão jurídica (com cada cláusula mapeada à matriz e marcadores preservados), os 2 ajustes exigidos nos documentos em pt-BR (listados abaixo para aprovação do dono), a especificação sem código das rotas por idioma em `radiant-app/src/config/legal.ts` e o adendo completo da EUA-B2 (cobertura derivada do corpus + 8 termos da EUA-A2 + 10 buscas refeitas na App Store EUA). A publicação dos textos legais e a submissão `1.8.0` continuam bloqueadas até: **Porta P3 / D4** (revisão por advogado licenciado nos EUA), **D2** (escolha do nome nos EUA), **D9** (definição do e-mail público em inglês) e **aprovação do dono** sobre as mudanças nos documentos em pt-BR.
- **Branch e PR:** `eua/b3-documentos-legais` — criada na worktree `../Radiant-eua-b` a partir de `origin/eua/b2-glossario-e-nome` (`a45498e1`) com `origin/claude/lancamento-eua` (`e6bfbda9` → topo atual) mesclada no commit base `0aebdc2e` (PRs #100, #102 e #104 permaneciam `OPEN` em `2026-11-29`); PR aberta contra `claude/lancamento-eua` após o push desta branch.
- **Run do Loop:** `run-1795957638384-eb917a7e` (worktree `../Radiant-eua-b`, escopo restrito exatamente aos 9 arquivos abaixo; fechado na sequência `loop validate` -> `step finish` -> `run close`).

## Feito

- **Alinhamento inicial:** ativado o projeto no Serena e lidas as memórias `core` e `lancamento-eua/estado`; relidas as decisões da seção 2 e os achados das rodadas 1 e 2 no fim da seção 5 de `docs/plans/2026-11-29-lancamento-eua.md`; auditados `docs/legal/politica-de-privacidade.md`, `docs/legal/CONTRATO_TELEMETRIA.md`, `docs/legal/pagina-de-suporte.md`, `radiant-app/src/config/legal.ts`, `SubscriptionScreen.tsx`, `ConversionService.ts`, `docs/runbooks/2026-11-13-liga-game-center.md` e os catálogos da EUA-A2 em `origin/eua/a2-camada-de-idiomas` (somente leitura).
- **Entrega A1 — Documentos legais em inglês americano (`docs/legal/eua/`), com marcadores (`[US APP NAME]`, `[SELLER NAME]`, `[CONTACT EMAIL]`, `[EFFECTIVE DATE]`), zero dados pessoais do dono, cada cláusula mapeada à linha de `matriz-de-conformidade.md` e lista de revisão por advogado dos EUA no fim de cada documento:**
  - [`docs/legal/eua/privacy-policy-en-US.md`](../../legal/eua/privacy-policy-en-US.md): resumo local-first, dados locais (40 unidades, funil local `ConversionService`, lembretes locais, backup privado iCloud), lista explícita do que não coleta (incluindo zero *Consumer Health Data* e zero geofencing para WA MHMDA / NV SB 370), serviços terceiros (Expo Updates, StoreKit, Game Center opcional com `gamePlayerID` escopado, Sentry desligado em produção, avaliação nativa da Apple sem *review gating*), declaração de não venda/compartilhamento e cláusula **Do Not Track (CalOPPA)**, privacidade infantil `<13` (COPPA + nota D11), retenção/exclusão/direitos, segurança/transferência internacional, alterações, contato e aviso educacional.
  - [`docs/legal/eua/terms-of-use-en-US.md`](../../legal/eua/terms-of-use-en-US.md): **Parte I** com análise comparativa (prós e contras) entre **Apple Standard EULA** vs **Termos de Uso próprios (incorporando os termos mínimos da Apple)** e **recomendação fundamentada pelos Termos próprios** (porque o EULA padrão da Apple não cobre o aviso educacional FDA, a descrição completa da assinatura + `30-Minute Preview` sem conversão automática, o aviso de não afiliação, nem o canal de direitos autorais / licenças abertas SIL OFL 1.1); **Parte II** com o rascunho completo dos Termos de Uso en-US (inclui aviso educacional FDA, elegibilidade/idade, licença, assinatura auto-renovável ROSCA/CA AB 2863/Apple 3.1.2, ausência de garantia de exame/não afiliação D1, PI/imagens clínicas desidentificadas/licenças abertas/DMCA, Game Center, isenções/limitação de responsabilidade, cláusulas obrigatórias da Apple e placeholder de lei aplicável para o advogado).
  - [`docs/legal/eua/support-page-en-US.md`](../../legal/eua/support-page-en-US.md): contato de suporte/privacidade/acessibilidade/copyright, FAQ completa para iOS (1ª onda D7: sem conta, offline, iCloud, troca de iPhone, exclusão de dados, `[US APP NAME] Unlimited` com Unlimited Hearts + 3 decorações exclusivas, `30-Minute Preview`, cancelamento, `Restore Purchases`, reembolsos via `reportaproblem.apple.com`, lembretes locais, Weekly League no Game Center), seção de suporte de acessibilidade (ADA / WCAG 2.1 AA), seção de créditos/licenças (`SIL OFL 1.1`) e aviso educacional.
  - [`docs/legal/eua/subscription-and-educational-notices-en-US.md`](../../legal/eua/subscription-and-educational-notices-en-US.md): texto de divulgação da assinatura para a tela de planos (benefícios completos com `Hearts` e as 3 decorações `Gold Frame`, `Comet Badge`, `Gold Card`; hierarquia visual de preço anual vs mensal; bloco de renovação automática, cobrança na `Apple Account` até 24h antes, imposto sobre vendas e cancelamento; estados ativo/cancelado/expirado/pendente; divulgação da `30-Minute Preview` sem conversão paga; bloco de assinatura para a descrição da App Store na EUA-B4), aviso educacional curto e expandido ("not medical advice"), **e a especificação sem código das rotas e URLs por idioma (`pt-BR` e `en-US`) para a Faixa A aplicar em `radiant-app/src/config/legal.ts`**.
- **Entrega A2 — Atualizações nos documentos em pt-BR (para aprovação explícita do dono):**
  - **`docs/legal/politica-de-privacidade.md`:**
    1. Data de `Última atualização` atualizada de `2026-11-15` para `2026-11-29`.
    2. Seção **3.1**: substituída a lista obsoleta de trilhas `"(Fundamentos, Tórax, Abdome)"` por `"trilha de tecnologia em radiologia e especialidades de imagem (40 unidades)"`, incluídos `"caderno de erros"` e `"decorações do perfil"`, e acrescentados os `"contadores locais de convites da assinatura (incluindo o controle da amostra única de 30 minutos de vidas ilimitadas)"` (deixando expresso que nada sai do aparelho).
    3. Introdução da seção **4**: corrigida a frase `"Há três situações em que dados técnicos podem ser processados por terceiros. Só a primeira é ativa na versão de lançamento."` (que havia ficado defasada após a inclusão da seção 4.3 do Game Center) para refletir com exatidão as quatro subseções (4.1 Expo ativa, 4.2 Sentry desligado, 4.3 Game Center opcional, 4.4 lojas/assinatura).
  - **`docs/legal/CONTRATO_TELEMETRIA.md`:**
    1. Data de `Última atualização` atualizada de `2026-09-23` para `2026-11-29`.
    2. Seção **1**: acrescentado item documentando o **`ConversionService` (F8 — 1.6)** (`ENABLE_CONVERSION_PROMPTS="true"`, `AsyncStorage` `STORAGE_KEYS.CONVERSION`, `lastInviteDay`, `sampleTakenAt` e os 6 contadores inteiros de `FunnelEvent`, 100% locais e fora do Sentry).
    3. Seção **1**: acrescentado item documentando a **Liga semanal no Game Center (`radiant-gamecenter`, F4 — 1.6)** (`EXPO_PUBLIC_ENABLE_LEAGUE="true"`, opcional, envio apenas do total semanal de XP ao placar `radiant.liga.semanal.xp` com `GKLocalPlayer.local.gamePlayerID` escopado, aba "Amigos" só com permissão do iOS, sem servidor próprio).
    4. Seção **1**: ajustada a nota do Sentry para refletir `eas.json` atual (nem `SENTRY_DSN` nem flag ativados em produção; `sendDefaultPii=false` e `tracesSampleRate=0`).
    5. Seção **5**: alinhado o mapeamento das fichas das lojas com `matriz-de-conformidade.md` § 3 (`ConversionService` local, Game Center via GameKit first-party e ressalva obrigatória de conferir no questionário vivo do App Store Connect na EUA-B10 se a Apple exige declarar `Gameplay Content` não vinculado à identidade).
- **Entrega B1 — Adendo ao glossário (`docs/content/eua/glossario-pt-en.md`):**
  - Substituída a medição por lista escrita à mão por **medição derivada diretamente do corpus** (`content-manifest/rtg-2026/aulas/*.json`, 40 unidades, 29.546 fragmentos): extraídas as **300 palavras** e os **150 pares de palavras (bigramas)** mais frequentes sem stopwords funcionais, classificado cada item como técnico ou não técnico, e conferida a cobertura **apenas na Coluna 1 (`Termo (pt-BR)`) da Seção 5** (eliminando qualquer auto-casamento com o script).
  - **Medição antes do adendo B3 (Coluna 1 da Seção 5):**
    - Top 300 palavras: `121` técnicas / `179` não técnicas → `74/121` cobertas (**`47` palavras técnicas faltavam**).
    - Top 150 bigramas: `64` técnicos / `86` não técnicos → `27/64` cobertos (**`37` pares técnicos faltavam**).
  - Todas as **47 palavras técnicas** e todos os **37 pares técnicos** ausentes foram adicionados às tabelas temáticas da Seção 5, atingindo **`121/121` palavras técnicas** e **`64/64` pares técnicos** (`0` ausentes).
  - Seção **5.7 (Interface):** acrescentados os **8 termos** usados pelo Codex na EUA-A2 (`refill`, `exam room`, `assessment`, `Gold Frame`, `Comet Badge`, `Gold Card`, `study reminders`, `Apple Account`), com seus equivalentes exatos em pt-BR.
- **Entrega B2 — Adendo aos nomes candidatos (`docs/store/eua/nomes-candidatos.md`):**
  - Refeitas ao vivo em `2026-11-29` todas as **10 buscas** na API pública da App Store EUA (`itunes.apple.com/search?...&country=us&entity=software&limit=25`).
  - Substituída a afirmação frágil `"resultCount: 0"` pelos **fatos estáveis** de cada nome: **Título igual (`Não` em 10/10)**, **Título contém o nome (`Não` em 10/10)** e **lista completa dos títulos difusos devolvidos** (com `trackId` e categoria) na data `2026-11-29`.

## Arquivos alterados

- `docs/legal/eua/privacy-policy-en-US.md` (criado)
- `docs/legal/eua/terms-of-use-en-US.md` (criado)
- `docs/legal/eua/support-page-en-US.md` (criado)
- `docs/legal/eua/subscription-and-educational-notices-en-US.md` (criado)
- `docs/legal/politica-de-privacidade.md` (editado — ajustes pt-BR para aprovação do dono)
- `docs/legal/CONTRATO_TELEMETRIA.md` (editado — ajustes pt-BR para aprovação do dono)
- `docs/content/eua/glossario-pt-en.md` (editado — adendo B2: cobertura derivada do corpus + termos EUA-A2)
- `docs/store/eua/nomes-candidatos.md` (editado — adendo B2: 10 buscas App Store EUA refeitas com fato estável)
- `docs/handoff/lancamento-eua/EUA-B3-retorno.md` (criado)

## Documentação atualizada

- Apenas os 9 arquivos acima em `docs/legal/`, `docs/content/eua/`, `docs/store/eua/` e `docs/handoff/lancamento-eua/`, respeitando rigorosamente os limites da task (sem tocar em `radiant-app/`, `docs/adr/`, `docs/STATUS.md`, `docs/FILA.md`, consoles ou publicações).

## Verificação (comando e resultado, com números)

- **Cobertura do glossário derivada do corpus (script em `docs/content/eua/glossario-pt-en.md` § 4, medindo apenas a Coluna 1 da Seção 5):**
  - `Unidades: 40 | Fragmentos: 29546`
  - **Antes do adendo B3:** Top 300 palavras = `121` técnicas / `179` não técnicas (`74/121` cobertas, **`47` faltavam**); Top 150 bigramas = `64` técnicos / `86` não técnicos (`27/64` cobertos, **`37` faltavam**).
  - **Depois do adendo B3:** `Top 300 palavras: 121 tecnicos, 179 nao tecnicos | Cobertos Col-1: 121/121 | Missing: []`; `Top 150 bigramas: 64 tecnicos, 86 nao tecnicos | Cobertos Col-1: 64/64 | Missing: []`.
  - Todos os **8 termos de interface da EUA-A2** (`Refill`, `Exam room`, `Assessment`, `Gold Frame`, `Comet Badge`, `Gold Card`, `Study reminders`, `Apple Account`) confirmados na Seção 5.7.
- **Reexecução das 10 buscas na App Store EUA (`itunes.apple.com/search?...&country=us&entity=software&limit=25`, `2026-11-29`):** `10/10` retornaram HTTP 200; **`10/10` com `título igual = Não` e `título contém o nome = Não`** (resultados difusos: `RadCadence`=3, `RadCairn`=3, `RadHone`=1, `RadGrasp`=15, `RadCues`=5, `IsoTrail`=5, `RadAnchor`=25, `RadTally`=2, `RadPacing`=22, `RadTrail`=25, todos registrados com títulos e IDs). Todos os `10/10` subtítulos conferidos com comprimento entre `24` e `29` caracteres (`≤ 30`).
- **Auditoria de dados pessoais e caminhos locais:** script confirmou `0` ocorrências de dados pessoais do dono nos 4 novos arquivos de `docs/legal/eua/` (somente marcadores `[US APP NAME]`, `[SELLER NAME]`, `[CONTACT EMAIL]`, `[EFFECTIVE DATE]`) e `0` caminhos absolutos locais de máquina.
- **Contrato de documentação (Node `v20.20.2`):** `node scripts/qa/docs-contract.mjs` → `PASS documentation contract`.
- **Validação completa do Loop (`loop validate --run run-1795957638384-eb917a7e`, 15 validadores) e fechamento (`step finish` -> `run close`):** executados imediatamente antes do commit e reportados com tempos e contagens na PR e na resposta final.

## Problemas encontrados

- **Auto-casamento potencial no script da EUA-B2:** na EUA-B2, o script buscava os termos no arquivo inteiro do glossário; se o próprio script lista os termos no topo, a checagem poderia casar consigo mesma. Corrigido na EUA-B3 restringindo a checagem estritamente à **Coluna 1 (`Termo (pt-BR)`) das tabelas da Seção 5**, o que revelou os `47` unigramas e `37` bigramas técnicos reais que faltavam.
- **Inconsistência numérica na introdução da § 4 de `docs/legal/politica-de-privacidade.md`:** o texto dizia "Há três situações... Só a primeira é ativa", embora já existissem 4 subseções (4.1–4.4) incluindo o Game Center opcional (4.3). Corrigido para aprovação do dono.
- **Instabilidade de `resultCount: 0` na API da App Store:** confirmado que a busca difusa da Apple varia o total de resultados irrelevantes entre execuções; trocado pelo critério estável de título igual / título contendo o nome + registro dos títulos devolvidos.

## Desvios do pedido e por quê

- A branch `eua/b3-documentos-legais` saiu de `origin/eua/b2-glossario-e-nome` (`a45498e1`) com `origin/claude/lancamento-eua` mesclada (`0aebdc2e`), em vez de `origin/main`, porque as PRs #100, #102 e #104 seguiam `OPEN` em `2026-11-29` — exatamente conforme a regra condicional do prompt.
- Nenhum outro desvio.

## Não feito ou não verificado

- **Revisão jurídica por advogado licenciado nos EUA (Decisão D4 / Porta P3):** não executada (papel humano). Os 4 documentos em `docs/legal/eua/` são rascunhos com checklist jurídico ao fim de cada arquivo e **não devem ser publicados** antes dessa revisão.
- **Cláusula de lei aplicável / foro / arbitragem** na Seção 10 de `terms-of-use-en-US.md`: mantida como marcador explícito para redação pelo advogado dos EUA.
- **Substituição dos marcadores (`[US APP NAME]`, `[SELLER NAME]`, `[CONTACT EMAIL]`, `[EFFECTIVE DATE]`) e definição das URLs finais de hospedagem:** aguarda decisões **D2**, **D9** e data de publicação.
- **Publicação de páginas web, edição de `radiant-app/src/config/legal.ts` ou ações em consoles:** não feitas (fora dos limites da EUA-B3).
- **Busca exaustiva interativa no `tmsearch.uspto.gov` / *common law*** em `nomes-candidatos.md`: continua explicitamente marcada como **`não verificado`** (papel do advogado de marcas).

## Decisões que esperam o dono

1. **Aprovação das mudanças em pt-BR:** revisar e aprovar os ajustes feitos em `docs/legal/politica-de-privacidade.md` (trilhas antigas na § 3.1 + contadores locais de convite + introdução da § 4) e `docs/legal/CONTRATO_TELEMETRIA.md` (inclusão de `ConversionService` F8, Game Center F4 e ressalva `Gameplay Content` na § 5) antes de publicar a política pt-BR atualizada no site.
2. **Termos de Uso EUA (Parte I de `terms-of-use-en-US.md`):** aprovar a recomendação pela **Opção B (Termos de Uso próprios incorporando os termos mínimos da Apple)** para enviar junto com a Política de Privacidade à revisão do advogado dos EUA (**D4 / Porta P3**).
3. **Estratégia de domínio/URLs (`subscription-and-educational-notices-en-US.md` § 3.2) + D2 e D9:** ao escolher o nome nos EUA (D2) e o e-mail público em inglês (D9), decidir entre hospedar as páginas `en-US` em domínio `.com` próprio do novo nome (recomendado para separação de marca) ou em subcaminho de `saudediagnostica.com`.
4. **D4 / D11 (advogado dos EUA):** validar o pacote dos 4 documentos legais e definir se a `1.8.0` precisa de cláusula e implementação de `DeclaredAgeRange`/`PermissionKit` para TX SB 2420 / CA AB 1043.

## O que a próxima task precisa saber

- **EUA-A3 (interface em dois idiomas / `radiant-app/src/config/legal.ts`):** seguir a especificação da seção 3 de [`docs/legal/eua/subscription-and-educational-notices-en-US.md`](../../legal/eua/subscription-and-educational-notices-en-US.md) para tornar `LEGAL_LINKS` dependente de `AppLocale` (`getLegalLinks(locale)`), com `label`, `description`, `accessibilityHint` e `href` localizados; usar a copy de assinatura com `Hearts` e as 3 decorações exclusivas (`Gold Frame`, `Comet Badge`, `Gold Card`) + aviso educacional curto da seção 2; lembrar que nenhuma URL placeholder pode ir para produção sem responder HTTP 200.
- **EUA-B4 (textos de loja en-US):** reaproveitar integralmente o bloco de assinatura da seção 1.6 e o aviso educacional expandido da seção 2.2 de `subscription-and-educational-notices-en-US.md`, garantindo os links funcionais de `Privacy Policy` e `Terms of Use` na descrição da App Store (Apple 3.1.2) e zero menção a `ARRT`/`ASRT` (D1).
- **EUA-A4 e EUA-B5–B8 (tradução das aulas):** usar a versão atualizada de [`docs/content/eua/glossario-pt-en.md`](../../content/eua/glossario-pt-en.md), agora com 100% dos termos técnicos do top 300 palavras (`121/121`) e top 150 bigramas (`64/64`) cobertos na Coluna 1 da Seção 5 e todos os 8 termos da EUA-A2 na Seção 5.7.
- **EUA-B10 (consoles):** conferir que todas as URLs `en-US` configuradas em `legal.ts` e no App Store Connect (Support URL, Privacy Policy URL, Terms of Use URL na descrição) respondam HTTP 200 sem marcadores `[...]` antes de enviar a `1.8.0`.
