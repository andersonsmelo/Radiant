# EUA-B4b — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — os 4 pacotes em inglês americano para os profissionais externos (advogado EUA, advogado de marcas, contador EUA/BR e tecnólogo EUA), as 4 versões limpas de publicação dos documentos legais (verificadas byte a byte por script) e a página de orientação em português para o dono estão prontos para o dono revisar e anexar aos e-mails. O avanço das portas **P2** e **P3** depende das respostas dos profissionais e das decisões do dono (**D2**, **D4**, **D5**, **D6**, **D8**, **D9** e **D11**).
- **Branch e PR:** `eua/b4b-pacotes-de-revisao` — criada na worktree `../Radiant-eua-b` a partir de `origin/eua/b4-textos-de-loja` (`1b35f538`) com `origin/claude/lancamento-eua` mesclada no commit base `7fb245a6` (PRs #100, #102, #104, #105 e #107 permaneciam `OPEN` em `2026-11-29`); PR aberta contra `claude/lancamento-eua` após o push desta branch.
- **Run do Loop:** `run-1795989260813-b03ecda6` (worktree `../Radiant-eua-b`, escopo restrito exclusivamente aos 10 arquivos abaixo; fechado na sequência `loop validate` -> `step finish` -> `run close`).

## Feito

- **Alinhamento inicial:** ativado o projeto no Serena e lidas as memórias `core` e `lancamento-eua/estado`; relidas as decisões da seção 2 e os achados das rodadas 1 a 4 no fim da seção 5 de `docs/plans/2026-11-29-lancamento-eua.md` (incluindo a dúvida sobre `"exam room"` na ficha da loja e as 6 dúvidas terminológicas da `m01` registradas na EUA-A4 / PR #108).
- **1. Pacote do Advogado dos EUA (D4 e D11) — [`docs/handoff/lancamento-eua/pacotes/01-us-counsel-brief.md`](./pacotes/01-us-counsel-brief.md) (`en-US`):**
  - Memorando enxuto com o que o app é e o comportamento exato de dados verificado no build `production` (`matriz-de-conformidade.md` § 1 e § 3).
  - Lista única de **13 perguntas** consolidando os checklists dos 4 documentos de `docs/legal/eua/` e todas as linhas da matriz que pedem advogado, **ordenadas em Prioridade 1 (10 bloqueadores antes da submissão da `1.8.0`)** e **Prioridade 2 (3 itens para ondas futuras)** — incluindo Texas SB 2420 / Califórnia AB 1043 / Apple `DeclaredAgeRange` & `PermissionKit` (D11), Termos próprios vs. Apple Standard EULA, lei aplicável/foro/teto de responsabilidade, ROSCA/CA AB 2863 (`30-Minute Preview`), WA MHMDA/NV SB 370, CalOPPA/CCPA/FTC § 5, FDA *Non-Device*, 5 imagens clínicas próprias `CC BY 4.0` + 5 obras em domínio público, endereço físico para pessoa física (D3), ADA Title III e DMCA sem UGC.
- **2. Versões limpas dos 4 documentos legais em [`docs/legal/eua/publicacao/`](../../legal/eua/publicacao/):**
  - `privacy-policy-en-US.md` (`9.845` chars), `terms-of-use-en-US.md` (`10.089` chars), `support-page-en-US.md` (`4.968` chars) e `subscription-and-educational-notices-en-US.md` (`4.532` chars).
  - Geradas deterministicamente a partir dos 4 rascunhos de `docs/legal/eua/` sem alterar nem inventar texto legal: removidas exclusivamente as anotações `(Matriz: …)`, `(Decisão …)`, notas internas de rascunho/Faixa A, a Parte I comparativa dos Termos e os checklists finais; todos os marcadores (`[US APP NAME]`, `[SELLER NAME]`, `[CONTACT EMAIL]`, `[EFFECTIVE DATE]`, `[EN-US PRIVACY URL]`, `[EN-US TERMS URL]`, `[GOVERNING LAW & DISPUTES — TO BE FINALIZED BY U.S. COUNSEL]`) foram preservados.
- **3. Pacote do Advogado de Marcas (D2) — [`docs/handoff/lancamento-eua/pacotes/02-us-trademark-counsel-brief.md`](./pacotes/02-us-trademark-counsel-brief.md) (`en-US`, página única):**
  - Contexto de por que a marca será trocada nos EUA (`RadiAnt DICOM Viewer` / Medixant, `Epic Radiant` / Epic Systems e apps `Radiant` na App Store EUA), Classes de Nice **9, 41 e 42**, o que já foi checado em `2026-11-29` vs. o que permanece **`não verificado`** (busca completa no USPTO `tmsearch.uspto.gov`/TSDR e direitos *common law* sem registro), tabela completa dos **10 nomes candidatos** (Grupos 1 e 2) e 3 perguntas objetivas (risco de confusão, descritividade § 2(e)(1) e sequência de registro PF → PJ).
- **4. Pacote do Contador EUA–Brasil (D3 e D6) — [`docs/handoff/lancamento-eua/pacotes/03-us-br-tax-accountant-brief.md`](./pacotes/03-us-br-tax-accountant-brief.md) (`en-US`):**
  - Base factual confirmada (ausência de tratado fiscal Brasil–EUA na tabela do IRS, `W-8BEN` Parte II em branco, Apple como *Marketplace Facilitator* para *sales tax*, preços atuais no Brasil `R$ 19,90` / `R$ 149,90`).
  - Tabela comparativa dos **3 cenários de preço em USD da EUA-B4** (`$4.99/$39.99`, `$3.99/$29.99`, `$6.99/$49.99`) sob comissão de `15%`/`30%` e retenção EUA de `0%`/`30%`.
  - **9 perguntas** divididas em retenção na fonte + `W-8BEN`, tributação no Brasil (`IRPF / Carnê-Leão` + reciprocidade de crédito) e conversão futura para empresa (`Ltda./SLU` + transição `W-8BEN` → `W-8BEN-E`).
- **5. Pacote do Tecnólogo dos EUA (D5 e D8) — [`docs/handoff/lancamento-eua/pacotes/04-us-radtech-reviewer-brief.md`](./pacotes/04-us-radtech-reviewer-brief.md) (`en-US`):**
  - Espaço marcado na Seção 1 para anexar a **`m01` em inglês** assim que a EUA-A4b concluir (mais amostra de 10% após a Porta P2).
  - Roteiro com os **5 critérios** (`Factual`, `Terminology`, `Units`, `Answer Drift`, `Tone`), planilha de registro pronta, e todas as dúvidas já abertas: se **`"exam room"`** na ficha da loja pode ser lido como sala de prova (vs. `imaging room` / `x-ray room`), a tabela de **unidades e convenções (D8)**, os **15 termos divergentes** da § 3 do glossário e as **6 dúvidas terminológicas iniciais da `m01`** levantadas na EUA-A4 (`radiologic technologist`, `radiology report`, `exam order`, `medical record`, `companion`, `Prof. Lia`/`Dr. Carlos`).
- **6. Guia do Dono em português — [`docs/handoff/lancamento-eua/pacotes/00-guia-do-dono-pt-BR.md`](./pacotes/00-guia-do-dono-pt-BR.md):**
  - Mapa completo em pt-BR: para cada um dos 4 profissionais, lista exata do que anexar, o que o dono precisa decidir/preencher antes de enviar, o que cada resposta destrava no plano e a ordem sugerida de disparo.

## Arquivos alterados

- `docs/handoff/lancamento-eua/pacotes/00-guia-do-dono-pt-BR.md` (criado)
- `docs/handoff/lancamento-eua/pacotes/01-us-counsel-brief.md` (criado)
- `docs/handoff/lancamento-eua/pacotes/02-us-trademark-counsel-brief.md` (criado)
- `docs/handoff/lancamento-eua/pacotes/03-us-br-tax-accountant-brief.md` (criado)
- `docs/handoff/lancamento-eua/pacotes/04-us-radtech-reviewer-brief.md` (criado)
- `docs/legal/eua/publicacao/privacy-policy-en-US.md` (criado)
- `docs/legal/eua/publicacao/terms-of-use-en-US.md` (criado)
- `docs/legal/eua/publicacao/support-page-en-US.md` (criado)
- `docs/legal/eua/publicacao/subscription-and-educational-notices-en-US.md` (criado)
- `docs/handoff/lancamento-eua/EUA-B4b-retorno.md` (criado)

## Documentação atualizada

- Apenas os 10 arquivos acima em `docs/handoff/lancamento-eua/pacotes/`, `docs/legal/eua/publicacao/` e `docs/handoff/lancamento-eua/EUA-B4b-retorno.md`, respeitando os limites da task (sem tocar em `radiant-app/`, `content-manifest/`, `docs/adr/`, `docs/STATUS.md`, `docs/FILA.md` nem nos rascunhos originais de `docs/legal/eua/`).

## Verificação (comando e resultado, com números)

- **Script de equivalência determinística das 4 versões limpas (`docs/legal/eua/publicacao/*.md` == `clean_draft(docs/legal/eua/*.md)`) e auditoria de zero dados pessoais / zero caminhos locais:**
  ```text
  [OK] docs/legal/eua/publicacao/privacy-policy-en-US.md: draft=13405 chars -> clean=9845 chars (byte-for-byte verified)
  [OK] docs/legal/eua/publicacao/terms-of-use-en-US.md: draft=17103 chars -> clean=10089 chars (byte-for-byte verified)
  [OK] docs/legal/eua/publicacao/support-page-en-US.md: draft=7159 chars -> clean=4968 chars (byte-for-byte verified)
  [OK] docs/legal/eua/publicacao/subscription-and-educational-notices-en-US.md: draft=11541 chars -> clean=4532 chars (byte-for-byte verified)
  [OK] Zero leftover annotations (Matriz/Decisão/Checklist/Draft Notice/Part I) across all 4 clean files.
  [OK] All placeholders ([US APP NAME], [SELLER NAME], [CONTACT EMAIL], [EFFECTIVE DATE]) preserved.
  [OK] Zero owner personal data and zero local machine paths across all 10 files.
  ```
- **Contrato de documentação (Node `v20.20.2`):** `node scripts/qa/docs-contract.mjs` → `PASS documentation contract`.
- **Validação completa do Loop (`loop validate --run run-1795989260813-b03ecda6`, 15 validadores) e fechamento (`step finish` -> `run close`):** executados imediatamente antes do commit e reportados com tempos e contagens na PR e na resposta final.

## Problemas encontrados

- Na primeira passagem de limpeza automática, anotações inline sem dois-pontos (`*(Decisão D3)*` e `*(Decisões D2, D7)*`) e duas referências internas de URL no rascunho de suporte sobraram nos arquivos limpos; o regex e o verificador foram ajustados na mesma sessão e a segunda passagem confirmou `0` resíduos e correspondência byte a byte.

## Desvios do pedido e por quê

- A branch `eua/b4b-pacotes-de-revisao` saiu de `origin/eua/b4-textos-de-loja` (`1b35f538`) com `origin/claude/lancamento-eua` mesclada (`7fb245a6`), em vez de `origin/main`, porque as PRs #100, #102, #104, #105 e #107 seguiam `OPEN` em `2026-11-29` — exatamente conforme a regra condicional do prompt.
- Nenhum outro desvio.

## Não feito ou não verificado

- **Anexo da `m01` em inglês no pacote do tecnólogo:** a `m01` revisada/lado a lado está em andamento na EUA-A4b; o lugar dela ficou explicitamente marcado na Seção 1 de `04-us-radtech-reviewer-brief.md` e no `00-guia-do-dono-pt-BR.md`.
- **Nenhum e-mail enviado, nenhuma contratação realizada, nenhum arquivo publicado e nenhum console alterado.**
- Todos os pontos ainda pendentes de profissionais (busca completa no USPTO/*common law*, alíquota efetiva de retenção EUA `0%` vs `30%`, obrigatoriedade de `DeclaredAgeRange`/`PermissionKit`, lei aplicável/foro) continuam explicitamente enquadrados como perguntas, nunca como fatos concluídos.

## Decisões que esperam o dono

1. **Escolher 2–3 nomes finalistas** do Grupo 1 de `02-us-trademark-counsel-brief.md` antes de enviar ao advogado de marcas (**D2**).
2. **Disparar os e-mails** aos 4 profissionais seguindo `00-guia-do-dono-pt-BR.md` (advogado EUA, advogado de marcas e contador já podem sair agora; tecnólogo assim que a EUA-A4b entregar o caderno da `m01`).
3. **Confirmar D9** (e-mail público próprio do produto) e aprovar os ajustes pt-BR da EUA-B3.

## O que a próxima task precisa saber

- **EUA-A4b / Porta P2:** ao fechar o caderno lado a lado da `m01`, basta anexá-lo ao pacote `docs/handoff/lancamento-eua/pacotes/04-us-radtech-reviewer-brief.md` (lugar já marcado na § 1).
- **EUA-B5 (tradução em volume m17–m24):** aguarda o retorno do tecnólogo (D5/D8) sobre os 15 termos divergentes, unidades e `"exam room"`, bem como as 6 dúvidas iniciais da `m01` para congelar o glossário antes do volume.
- **EUA-B10 (consoles e publicação legal):** partir sempre dos 4 arquivos limpos de `docs/legal/eua/publicacao/` (após incorporar os redlines do advogado EUA da D4 e substituir `[US APP NAME]`, `[SELLER NAME]`, `[CONTACT EMAIL]`, `[EFFECTIVE DATE]` e URLs HTTP 200).
