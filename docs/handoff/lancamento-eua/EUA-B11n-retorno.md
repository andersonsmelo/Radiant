# EUA-B11n — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — `RadCadence` (subtítulo `Radiology Study & Review`, assinatura `RadCadence Unlimited`) foi aplicado a todos os documentos de loja, legais, pacotes e roteiros, com zero ocorrências de `[US APP NAME]`; trata-se da **escolha do dono (2026-12-10), ainda não liberada juridicamente** até o parecer do advogado de marcas (e permanecem abertas D4, D5, D6, D9, D10 e D11).
- **Branch e PR:** `eua/b11n-nome-nos-documentos` (criada com `git switch --no-track -c` a partir de `origin/main` em `594cb9b0`); PR em rascunho contra `main` (se `gh` falhar por TLS local, o push vai ao remoto e o controlador abre a PR — resultado registrado na resposta ao dono).
- **Run do Loop:** `run-1796940962789-dc307874` (23 arquivos declarados em `docs/`); resultado de `loop validate` e estado final registrados na resposta ao dono. Sessão do cérebro: `brain-session-1796938864115-75d85d1e`.

## Feito

1. **Substituição do marcador `[US APP NAME]` por `RadCadence`:**
   - Aplicada em `docs/store/textos-loja-en-US.md`, `docs/store/eua/` (roteiros Apple e Play, lista final, plano de reversão, respostas de suporte e acompanhamento de 2 semanas), `docs/legal/eua/` (4 arquivos) e `docs/legal/eua/publicacao/` (4 arquivos + `README.md`).
   - Os marcadores `[SELLER NAME]`, `[CONTACT EMAIL]` e `[EFFECTIVE DATE]` foram preservados integralmente; nenhuma outra alteração foi feita nos textos legais.
   - Nenhum arquivo `docs/handoff/lancamento-eua/*-retorno.md` histórico foi alterado.
2. **Ficha de loja (`docs/store/textos-loja-en-US.md`):**
   - Atualizada com **`RadCadence`** (10/30), subtítulo **`Radiology Study & Review`** (24/30) e assinatura **`RadCadence Unlimited`** (20/30; mensal `28/30`, anual `27/30`).
   - **Ajuste nas palavras-chave (§ 1.3):** trocado `dosimetry` por `practice` (`radiography,x-ray,positioning,anatomy,ct,mri,fluoroscopy,practice,ultrasound,alara,radiation,quiz` — **97 / 100 caracteres**), porque `Practice` saiu do subtítulo ao trocar `Radiology Study & Practice` por `Radiology Study & Review`, enquanto `Review` passou a ser indexada pelo subtítulo e nem `rad` nem `cadence` (partes de `RadCadence`) se repetem nas keywords.
   - Todos os **16 limites de caracteres** reconferidos por script (`0` sobreposições com Nome+Subtítulo, `0` termos proibidos/marcas de terceiros, `0` vazamento iOS no texto do Play).
3. **Pacotes dos profissionais (`docs/handoff/lancamento-eua/pacotes/`):**
   - `02-us-trademark-counsel-brief.md` reescrito para pedir busca completa de anterioridade no USPTO (Classes 9, 41 e 42) e *common law* para **`RadCadence`** (escolha do dono em `2026-12-10`, reconferida no mesmo dia), mantendo **`RadCues`** e **`IsoTrail`** como nomes de reserva e preservando as **3 perguntas** originais.
   - `01-us-counsel-brief.md`, `03-us-br-tax-accountant-brief.md` e `04-us-radtech-reviewer-brief.md` atualizados com `RadCadence`.
   - `00-guia-do-dono-pt-BR.md` atualizado com a decisão D2 (`RadCadence` escolhido, busca pendente com reservas `RadCues` e `IsoTrail`, manter domínio/registro aguardando parecer).
4. **Registro da decisão em `docs/store/eua/nomes-candidatos.md`:**
   - Bloco acrescentado no topo com a decisão do dono (`2026-12-10`), subtítulo `Radiology Study & Review`, reconferência do controlador em `2026-12-10` (nenhum app de título igual na App Store dos EUA; `radcadence.com` sem registro) e aviso de que aguarda parecer do advogado de marcas. A tabela original não foi refeita.
5. **URLs legais em inglês (`docs/legal/eua/publicacao/README.md`):**
   - Definidos os três caminhos com o nome novo sob `saudediagnostica.com`:
     - `https://saudediagnostica.com/radcadence/en/privacy/` (`public_html/radcadence/en/privacy/index.html`)
     - `https://saudediagnostica.com/radcadence/en/terms/` (`public_html/radcadence/en/terms/index.html`)
     - `https://saudediagnostica.com/radcadence/en/support/` (`public_html/radcadence/en/support/index.html`)
   - Comandos `ssh`/`scp`/`curl` e o trecho exato para a Faixa A aplicar em `radiant-app/src/config/legal.ts` atualizados com essas URLs. Nenhuma página publicada.
6. **Lista final de lançamento (`docs/store/eua/lista-final-de-lancamento.md`):**
   - Remedida na `main` (`594cb9b0`) em `2026-12-10`: itens que dependiam de D2 atualizados para o estado atual; tudo que ainda depende da busca formal de anterioridade ficou marcado como **`BLOQUEADO por parecer do advogado de marcas`**.
   - Seção 2.2 e 2.4 atualizadas com as entregas reais da PR #122 (`EUA-A10p`, já na `main`: acabamento de interface, 6 capturas em `docs/store/assets/en-US/` anteriores à `EUA-A11n`).
   - Seção 3 atualizada registrando que as **PRs #100 a #123 foram mescladas na `main` em `2026-12-10`** (`594cb9b0`) e listando as três branches novas sobre `main` (`claude/eua-d2-nome`, `EUA-A11n` e `eua/b11n-nome-nos-documentos`).
7. **Arte de destaque do Play (`1024×500`):**
   - Registrado em `docs/store/eua/roteiro-play-console.md` (Passo 2 e resumo) e em `docs/store/eua/lista-final-de-lancamento.md` (§ 2.4) que a versão em inglês precisa ser refeita com `RadCadence` (`scripts/assets/build-feature-graphic.py:72` desenha `"Radiant"`), permanecendo na **segunda onda** (D7).

## Arquivos alterados

- `docs/store/textos-loja-en-US.md`
- `docs/store/eua/acompanhamento-duas-semanas.md`
- `docs/store/eua/lista-final-de-lancamento.md`
- `docs/store/eua/nomes-candidatos.md`
- `docs/store/eua/plano-de-reversao.md`
- `docs/store/eua/roteiro-app-store-connect.md`
- `docs/store/eua/roteiro-play-console.md`
- `docs/store/eua/suporte-respostas-en-US.md`
- `docs/legal/eua/privacy-policy-en-US.md`
- `docs/legal/eua/subscription-and-educational-notices-en-US.md`
- `docs/legal/eua/support-page-en-US.md`
- `docs/legal/eua/terms-of-use-en-US.md`
- `docs/legal/eua/publicacao/README.md`
- `docs/legal/eua/publicacao/privacy-policy-en-US.md`
- `docs/legal/eua/publicacao/subscription-and-educational-notices-en-US.md`
- `docs/legal/eua/publicacao/support-page-en-US.md`
- `docs/legal/eua/publicacao/terms-of-use-en-US.md`
- `docs/handoff/lancamento-eua/pacotes/00-guia-do-dono-pt-BR.md`
- `docs/handoff/lancamento-eua/pacotes/01-us-counsel-brief.md`
- `docs/handoff/lancamento-eua/pacotes/02-us-trademark-counsel-brief.md`
- `docs/handoff/lancamento-eua/pacotes/03-us-br-tax-accountant-brief.md`
- `docs/handoff/lancamento-eua/pacotes/04-us-radtech-reviewer-brief.md`
- `docs/handoff/lancamento-eua/EUA-B11n-retorno.md` (novo)

Nenhum arquivo em `content-manifest/`, `radiant-app/`, `docs/STATUS.md`, `docs/FILA.md` ou `docs/handoff/lancamento-eua/*-retorno.md` anteriores foi alterado.

## Documentação atualizada

Os 22 documentos acima e este retorno. `docs/STATUS.md` e `docs/FILA.md` permaneceram intocados conforme o limite do pedido.

## Verificação (comando e resultado, com números)

- **Zero `[US APP NAME]`:** `grep -rn '\[US APP NAME\]' docs/store/ docs/legal/eua/ docs/handoff/lancamento-eua/pacotes/` → **0 ocorrências**.
- **Conferência de limites de caracteres e keywords (`docs/store/textos-loja-en-US.md` § 6):**
  - App Store Name: `10 / 30` (`RadCadence`)
  - App Store Subtitle: `24 / 30` (`Radiology Study & Review`)
  - App Store Keywords: `97 / 100` (`radiography,x-ray,positioning,anatomy,ct,mri,fluoroscopy,practice,ultrasound,alara,radiation,quiz`)
  - App Store Promo Text: `166 / 170`
  - App Store Description: `3090 / 4000` (com URLs `/radcadence/en/privacy/` e `/terms/`)
  - App Store What's New (`1.8.0`): `639 / 4000`
  - App Store Review Notes: `2142 / 4000`
  - Google Play Title: `27 / 30` (`RadCadence: Radiology Study`)
  - Google Play Short Description: `79 / 80`
  - Google Play Long Description: `2049 / 4000`
  - Sub Group Display Name: `20 / 30` (`RadCadence Unlimited`)
  - Sub Monthly Display Name: `28 / 30` (`RadCadence Unlimited Monthly`) · Description: `53 / 55`
  - Sub Annual Display Name: `27 / 30` (`RadCadence Unlimited Annual`) · Description: `53 / 55`
  - Game Center Leaderboard Name: `13 / 30` (`Weekly League`)
  - Sobreposição de keywords com Nome+Subtítulo (incluindo `rad` e `cadence`): `[]` · Termos proibidos: `[]` · Vazamento iOS no Play: `[]`.
- **Remedição na `main` (`594cb9b0`):** `content-manifest/rtg-2026/aulas/en-US/` = `40` unidades / `253` aulas; `copyBoundaryPending.json` = `0`; `app.json` = `1.7.0 (3)`, `CFBundleLocalizations: None`; `catalog.ts:59` = `'Radiant'` (Faixa A trocando na `EUA-A11n`); `legal.ts:12` = `{ ...currentUrls }`; `docs/store/assets/en-US/` = `6` capturas (anteriores à `EUA-A11n`).
- **`docs-contract` (Node 20.20.2):** `node --test scripts/qa/docs-contract.test.mjs` → `18/18` passando; `node scripts/qa/docs-contract.mjs` → `PASS documentation contract`.
- **`loop validate`:** executado após conferência de carga (`sysctl -n vm.loadavg`) sob `caffeinate -i`; resultado e estado do run informados na resposta ao dono.

## Problemas encontrados

- Nenhum bloqueio nos arquivos editados. (Se `gh pr create` falhar por certificado TLS local ao abrir a PR, o comportamento já era conhecido das tasks `EUA-B7a` e `EUA-B11p` e será relatado na resposta final após o push.)

## Desvios do pedido e por quê

- Nenhum desvio.

## Não feito ou não verificado

- Nenhuma edição em `content-manifest/`, `radiant-app/`, `docs/STATUS.md` ou `docs/FILA.md`.
- Nenhuma publicação web, alteração em console, compra de domínio (`radcadence.com`), registro de marca ou envio de e-mail.
- Busca formal de anterioridade no USPTO e em *common law* para `RadCadence`, `RadCues` e `IsoTrail` segue **não verificada** (papel do advogado de marcas).

## Decisões que esperam o dono

- Envio dos pacotes aos 4 profissionais (em especial o advogado de marcas para liberar `RadCadence`, e advogado/contador/tecnólogo para D4, D5, D6 e D11).
- Definição de D9 (`[CONTACT EMAIL]`) e ordem para D10 (versão `1.8.0` e build EAS).

## O que a próxima task precisa saber

- **Faixa A (`EUA-A10` / pós-publicação legal):** o snippet de `radiant-app/src/config/legal.ts` já está definido com `https://saudediagnostica.com/radcadence/en/privacy/`, `/support/` e `/terms/` em `docs/legal/eua/publicacao/README.md` § 5.
- **Capturas de loja (`docs/store/assets/en-US/`):** as 6 capturas da PR #122 foram tiradas antes da `EUA-A11n`; recapturar o que exibir `"Radiant"` após a `EUA-A11n` e gerar `subscription-review.png` após D6.
- **Google Play (2ª onda, D7):** a arte de destaque `1024×500` precisa de versão em inglês com `RadCadence`.
