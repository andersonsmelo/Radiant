# Publicação das páginas legais em inglês (`en-US`)

> **EUA-B11n · Atualizado em 2026-12-10** *(base: EUA-B11p, 2026-12-05)*. Nenhuma página foi publicada e nenhum texto legal foi editado além da troca do marcador pelo nome escolhido pelo dono (**`RadCadence`**, decisão D2 de `2026-12-10`). Os marcadores `[SELLER NAME]`, `[CONTACT EMAIL]`, `[EFFECTIVE DATE]`, `[EN-US PRIVACY URL]`, `[EN-US TERMS URL]` e `[GOVERNING LAW & DISPUTES — TO BE FINALIZED BY U.S. COUNSEL]` continuam nos arquivos até o fechamento do **parecer do advogado de marcas**, **D4** e **D9**.

---

## 1. Onde as páginas em português estão publicadas hoje (verificado em 2026-12-05)

| Item | O que o repositório mostra | Estado medido hoje |
| --- | --- | --- |
| **Código do app** (`radiant-app/src/config/legal.ts:3-13`) | `privacy`: `https://saudediagnostica.com/radiant/privacidade/`<br>`support`: `https://saudediagnostica.com/radiant/suporte/`<br>`terms`: `https://www.apple.com/legal/internet-services/itunes/dev/stdeula/`<br>`'en-US': { ...currentUrls }` (copia os destinos `pt-BR`) | Verificado no código (`eua/b10-roteiro-dos-consoles` e `eua/a9-qa-do-app-em-ingles`). |
| **Origem dos arquivos `pt-BR`** | `docs/legal/politica-de-privacidade.html` e `docs/legal/pagina-de-suporte.html` (fontes Markdown ao lado, `.md`), empacotados com instruções em `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md`. | Arquivos presentes no repositório. |
| **Hospedagem e deploy `pt-BR`** | `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md:27-31`: arquivos HTML estáticos servidos no domínio `saudediagnostica.com`, publicados por SSH no host `sd-hostgator` em `public_html/radiant/privacidade/index.html` e `public_html/radiant/suporte/index.html`. | `curl` em 2026-12-05: ambas as URLs retornam **HTTP 200**. |

---

## 2. Os quatro arquivos limpos em inglês nesta pasta

| # | Arquivo em `docs/legal/eua/publicacao/` | Destino de publicação | URL definida (`en-US`) | Caminho no servidor (`sd-hostgator`) |
| ---: | --- | --- | --- | --- |
| 1 | `privacy-policy-en-US.md` | Página HTML estática pública | `https://saudediagnostica.com/radcadence/en/privacy/` | `public_html/radcadence/en/privacy/index.html` |
| 2 | `terms-of-use-en-US.md` | Página HTML estática pública | `https://saudediagnostica.com/radcadence/en/terms/` | `public_html/radcadence/en/terms/index.html` |
| 3 | `support-page-en-US.md` | Página HTML estática pública | `https://saudediagnostica.com/radcadence/en/support/` | `public_html/radcadence/en/support/index.html` |
| 4 | `subscription-and-educational-notices-en-US.md` | **Não vira página web.** Vai para a tela de planos do app (`subscriptionCopy.ts`), avisos internos e bloco da descrição na App Store (`textos-loja-en-US.md`). | — | — |

> **Slug `/radcadence/en/...` (decisão D2 em `2026-12-10`):** as páginas em português continuam em `/radiant/privacidade/` e `/radiant/suporte/`. Para o lançamento nos EUA, o slug definido a partir do nome escolhido pelo dono é **`radcadence`** (`/radcadence/en/privacy/`, `/radcadence/en/terms/` e `/radcadence/en/support/`), evitando o uso de `/radiant/` nas URLs americanas. Como `RadCadence` ainda aguarda a busca completa de marcas, **não publique antes do parecer do advogado de marcas, de D4 e de D9** — se o parecer recomendar um nome de reserva (`RadCues` ou `IsoTrail`), o slug muda junto com o nome.

---

## 3. Pré-requisitos obrigatórios antes de gerar o HTML e publicar

1. **Parecer do advogado de marcas (D2):** liberação formal de `RadCadence` na busca completa do USPTO e *common law* (hoje é escolha do dono, não nome liberado).
2. **D4 fechada (Porta P3):** parecer do advogado dos EUA incorporado aos quatro arquivos, incluindo a redação final de `[GOVERNING LAW & DISPUTES — TO BE FINALIZED BY U.S. COUNSEL]` em `terms-of-use-en-US.md:105`.
3. **D9 fechada:** e-mail público do produto em inglês ativo (`[CONTACT EMAIL]`), diferente do e-mail pessoal do dono.
4. **Data definida:** `[EFFECTIVE DATE]` preenchida com a data real da publicação.
5. **Conferência de marcadores:** `grep -E '\[SELLER NAME\]|\[CONTACT EMAIL\]|\[EFFECTIVE DATE\]|\[EN-US |\[GOVERNING LAW' docs/legal/eua/publicacao/*.md` deve retornar **zero ocorrências** após o preenchimento aprovado pelo dono.

---

## 4. Passo a passo para publicar no mesmo servidor (`sd-hostgator`)

> **Regra do projeto:** SSH e publicação exigem ordem explícita do dono no momento da execução. Nenhuma ação abaixo foi executada.

1. **Converter os 3 arquivos Markdown aprovados para HTML estático autocontido**, reutilizando o mesmo molde visual limpo de `docs/legal/politica-de-privacidade.html` e `docs/legal/pagina-de-suporte.html`:
   - `<!doctype html>` com `<html lang="en-US">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">` e `<meta name="robots" content="index,follow">`;
   - CSS embutido no `<head>` (sem fonte remota, sem script, sem rastreador, com suporte a `prefers-color-scheme: dark`);
   - links absolutos funcionais entre as três páginas (`support` → `privacy` e `terms`; `terms` → `privacy`).
   - Salvar os HTMLs versionados no repositório (em `docs/legal/eua/publicacao/*.html`) em um run do Loop antes do upload, para que haja SHA-256 auditável.
2. **Calcular o SHA-256 local** dos três arquivos HTML (`shasum -a 256 docs/legal/eua/publicacao/*.html`).
3. **Subir os arquivos por SSH para `sd-hostgator`** (após ordem do dono):
   - Criar os diretórios:
     ```bash
     ssh sd-hostgator "mkdir -p public_html/radcadence/en/privacy public_html/radcadence/en/terms public_html/radcadence/en/support"
     ```
   - Enviar cada arquivo como `index.html`:
     ```bash
     scp docs/legal/eua/publicacao/privacy-policy-en-US.html sd-hostgator:public_html/radcadence/en/privacy/index.html
     scp docs/legal/eua/publicacao/terms-of-use-en-US.html   sd-hostgator:public_html/radcadence/en/terms/index.html
     scp docs/legal/eua/publicacao/support-page-en-US.html   sd-hostgator:public_html/radcadence/en/support/index.html
     ```
4. **Verificar de fora (anônimo, sem login e sem cookie):**
   ```bash
   for path in privacy terms support; do
     curl -sS -o /dev/null -w "$path -> %{http_code} (redirects: %{num_redirects})\n" -L "https://saudediagnostica.com/radcadence/en/$path/"
   done
   ```
   Critérios de aceite (mesmos de `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md`):
   - **HTTP 200 direto** em todas as três URLs (e no máximo 1 salto se normalizar barra final);
   - acesso público e anônimo de fora do Brasil (sem login, captcha, geobloqueio ou consent wall escondendo o texto);
   - SHA-256 servido pela URL igual ao SHA-256 do arquivo local;
   - `lang="en-US"` e UTF-8 íntegros; nenhum marcador `[...]` visível;
   - páginas `pt-BR` (`/radiant/privacidade/` e `/radiant/suporte/`) intactas e ainda respondendo HTTP 200.

---

## 5. Troca correspondente em `radiant-app/src/config/legal.ts` (Faixa A)

Depois que as três URLs responderem HTTP 200 com os textos aprovados, a **Faixa A** atualiza `radiant-app/src/config/legal.ts` (linhas 9–13). Hoje o arquivo tem:

```ts
const urlsByLocale: Record<AppLocale, Record<keyof typeof currentUrls, string>> = {
  'pt-BR': currentUrls,
  // EUA-B3: trocar os destinos quando as páginas en-US forem aprovadas e publicadas.
  'en-US': { ...currentUrls },
};
```

Após a publicação, a Faixa A substitui o bloco `'en-US'` por:

```ts
const urlsByLocale: Record<AppLocale, Record<keyof typeof currentUrls, string>> = {
  'pt-BR': currentUrls,
  'en-US': {
    privacy: 'https://saudediagnostica.com/radcadence/en/privacy/',
    support: 'https://saudediagnostica.com/radcadence/en/support/',
    terms: 'https://saudediagnostica.com/radcadence/en/terms/',
  },
};
```

**Conferências para a Faixa A após a troca:**
- Os testes de `legal.ts` / `SettingsScreen` / `SubscriptionScreen` continuam verdes em `pt-BR` e passam a verificar as três URLs `en-US`.
- No simulador em inglês, abrir *Settings → Privacy / Terms of Use / Support Center* e os links *Privacy Policy* e *Terms of Use* da tela de planos e confirmar que cada um abre a página em inglês correta.
- Atualizar as mesmas URLs nos passos 2, 4 e 9 de `docs/store/eua/roteiro-app-store-connect.md` e em `docs/store/textos-loja-en-US.md`.
