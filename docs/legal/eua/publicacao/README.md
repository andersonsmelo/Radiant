# Publicação das páginas legais em inglês (`en-US`)

> **Atualizado em 2026-12-21 (`INT-B2` — pronto no repositório, pendente de publicação pelo dono):** as páginas de privacidade e de suporte em inglês foram atualizadas para leitores de qualquer país (removida a restrição aos Estados Unidos na política; incluídos responsável pela privacidade, idade mínima de consentimento por região, bases legais, direitos do titular e autoridades ICO/Reino Unido e DPC/Irlanda; suporte alinhado ao Backup no iCloud e direitos legais do consumidor). **As versões atualmente no ar em `saudediagnostica.com` continuam sendo as de `2026-12-17`** até o dono aprovar e publicar os novos HTMLs abaixo por SSH. Os termos de uso seguem sendo o contrato padrão da Apple (decisão D4). O texto abaixo guarda o histórico e os novos checksums.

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
| 1 | `privacy-policy-en-US.md` | Página HTML estática pública | `https://saudediagnostica.com/radtech-daily/en/privacy/` | `public_html/radtech-daily/en/privacy/index.html` |
| 2 | `terms-of-use-en-US.md` | **Não é publicado.** Decisão do dono em `2026-12-17`: os termos nos EUA são o contrato padrão da Apple, como no Brasil | `https://www.apple.com/legal/internet-services/itunes/dev/stdeula/` | — |
| 3 | `support-page-en-US.md` | Página HTML estática pública | `https://saudediagnostica.com/radtech-daily/en/support/` | `public_html/radtech-daily/en/support/index.html` |
| 4 | `subscription-and-educational-notices-en-US.md` | **Não vira página web.** Vai para a tela de planos do app (`subscriptionCopy.ts`), avisos internos e bloco da descrição na App Store (`textos-loja-en-US.md`). | — | — |

> **Slug `/radtech-daily/en/...` (decisão D2 em `2026-12-11`):** as páginas em português continuam em `/radiant/privacidade/` e `/radiant/suporte/`. Para o lançamento nos EUA, o slug vem do nome escolhido pelo dono, `RadTech Daily`: `/radtech-daily/en/privacy/` e `/radtech-daily/en/support/`, sem `/radiant/` nas URLs americanas. Não há advogado no projeto: a triagem de marcas é do controlador, e a publicação espera só a revisão dos textos (D4) e o e-mail público (D9). Se o nome mudar, o slug muda junto.

---


## Estado em 2026-12-21 (`INT-B2`): atualização internacional pronta para republicação

Os arquivos `.md` e `.html` foram atualizados em `2026-12-21` para a abertura internacional (Onda 1 e demais países de língua inglesa), mantendo intactas todas as divulgações aplicáveis aos EUA (CalOPPA, DNT, CCPA/CPRA, Texas TDPSA, COPPA e Declared Age Range):

| Arquivo (versão `2026-12-21` — pronta no repositório) | Destino no servidor (`sd-hostgator`) | URL pública | SHA-256 |
| --- | --- | --- | --- |
| `privacy-policy-en-US.html` | `public_html/radtech-daily/en/privacy/index.html` | `https://saudediagnostica.com/radtech-daily/en/privacy/` | `99aa9481e090c8a60c06d506c524748002fe394ba0b383dbc76f7c00e2a264d8` |
| `support-page-en-US.html` | `public_html/radtech-daily/en/support/index.html` | `https://saudediagnostica.com/radtech-daily/en/support/` | `df7e228bafb1c23cba6b714f4410a74e104936fe3066a85c8412f2138d6ebdfd` |

**Publicadas em 2026-12-22 por SSH, com ordem do dono na conversa:** os três `index.html` foram sobrescritos em `sd-hostgator`, e os SHA-256 lidos no servidor e pela URL pública (HTTP 200, sem redirecionar) são os deste repositório: privacidade em inglês `99aa9481…`, suporte em inglês `df7e228b…`, suporte em português `d56341df…`. As versões anteriores ficaram em `~/backup-radiant-legal-2026-12-22/`, fora da pasta pública.

**Registro anterior:** nenhuma página foi publicada na task `INT-B2`. As versões atualmente publicadas no servidor desde `2026-12-17` têm os hashes anteriores:

| Arquivo (versão `2026-12-17` — no ar até republicação) | SHA-256 |
| --- | --- |
| `privacy-policy-en-US.html` | `fcc75939cdcd429a045d94e8467a984cf6661fb88e2db41a62bc29001201ed25` |
| `support-page-en-US.html` | `06354398495dc06517a457e2db770606a1f308c654c58060c71c29e394c77398` |

Quem editar o `.md` precisa gerar o `.html` de novo e atualizar esta tabela.
**Publicadas em 2026-12-17 por SSH, com ordem do dono:**
`https://saudediagnostica.com/radtech-daily/en/privacy/` e `/support/` respondiam
200, sem redirecionar, com os hashes de `2026-12-17`. As duas URLs já estão no
App Store Connect, na localização em inglês — basta sobrescrever os dois
`index.html` no servidor quando o dono aprovar a revisão de `2026-12-21`. O aviso
do alto desta página e as seções 3 e 4 ficam como registro operacional.

## 3. Pré-requisitos obrigatórios antes de gerar o HTML e publicar

1. **Nome (D2):** `RadTech Daily`, escolhido pelo dono em `2026-12-11`, com triagem de marcas do controlador em `docs/store/eua/nomes-candidatos.md`. Não há advogado no projeto.
2. **Textos (D4):** revisados pelo controlador com o dono em `2026-12-17`, sem advogado. O que mudou: os termos passam a ser o contrato padrão da Apple, e a política descreve o backup opcional no iCloud, que o app tem e o rascunho não citava. O risco que sobra é do dono.
3. **D9 fechada:** e-mail público do produto em inglês ativo (`[CONTACT EMAIL]`), diferente do e-mail pessoal do dono.
4. **Data definida:** `[EFFECTIVE DATE]` preenchida com a data real da publicação.
5. **Conferência de marcadores:** `grep -E '\[SELLER NAME\]|\[CONTACT EMAIL\]|\[EFFECTIVE DATE\]|\[EN-US |\[GOVERNING LAW' docs/legal/eua/publicacao/*.md` deve retornar **zero ocorrências** após o preenchimento aprovado pelo dono.

---

## 4. Passo a passo para publicar no mesmo servidor (`sd-hostgator`)

> **Regra do projeto:** SSH e publicação exigem ordem explícita do dono no momento da execução. Nenhuma ação abaixo foi executada.

1. **Converter os 2 arquivos Markdown aprovados (política e suporte) para HTML estático autocontido**, reutilizando o mesmo molde visual limpo de `docs/legal/politica-de-privacidade.html` e `docs/legal/pagina-de-suporte.html`:
   - `<!doctype html>` com `<html lang="en-US">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">` e `<meta name="robots" content="index,follow">`;
   - CSS embutido no `<head>` (sem fonte remota, sem script, sem rastreador, com suporte a `prefers-color-scheme: dark`);
   - links absolutos funcionais entre as duas páginas (`support` → `privacy`) e para o contrato padrão da Apple.
   - Salvar os HTMLs versionados no repositório (em `docs/legal/eua/publicacao/*.html`) em um run do Loop antes do upload, para que haja SHA-256 auditável.
2. **Calcular o SHA-256 local** dos dois arquivos HTML (`shasum -a 256 docs/legal/eua/publicacao/*.html`).
3. **Subir os arquivos por SSH para `sd-hostgator`** (após ordem do dono):
   - Criar os diretórios:
     ```bash
     ssh sd-hostgator "mkdir -p public_html/radtech-daily/en/privacy public_html/radtech-daily/en/support"
     ```
   - Enviar cada arquivo como `index.html`:
     ```bash
     scp docs/legal/eua/publicacao/privacy-policy-en-US.html sd-hostgator:public_html/radtech-daily/en/privacy/index.html
     scp docs/legal/eua/publicacao/support-page-en-US.html   sd-hostgator:public_html/radtech-daily/en/support/index.html
     ```
4. **Verificar de fora (anônimo, sem login e sem cookie):**
   ```bash
   for path in privacy support; do
     curl -sS -o /dev/null -w "$path -> %{http_code} (redirects: %{num_redirects})\n" -L "https://saudediagnostica.com/radtech-daily/en/$path/"
   done
   ```
   Critérios de aceite (mesmos de `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md`):
   - **HTTP 200 direto** nas duas URLs (e no máximo 1 salto se normalizar barra final);
   - acesso público e anônimo de fora do Brasil (sem login, captcha, geobloqueio ou consent wall escondendo o texto);
   - SHA-256 servido pela URL igual ao SHA-256 do arquivo local;
   - `lang="en-US"` e UTF-8 íntegros; nenhum marcador `[...]` visível;
   - páginas `pt-BR` (`/radiant/privacidade/` e `/radiant/suporte/`) intactas e ainda respondendo HTTP 200.

---

## 5. Troca correspondente em `radiant-app/src/config/legal.ts` (Faixa A)

Depois que as duas URLs responderem HTTP 200 com os textos aprovados, a **Faixa A** atualiza `radiant-app/src/config/legal.ts` (linhas 9–13). Hoje o arquivo tem:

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
    privacy: 'https://saudediagnostica.com/radtech-daily/en/privacy/',
    support: 'https://saudediagnostica.com/radtech-daily/en/support/',
    terms: currentUrls.terms, // contrato padrão da Apple, igual ao pt-BR
  },
};
```

**Conferências para a Faixa A após a troca:**
- Os testes de `legal.ts` / `SettingsScreen` / `SubscriptionScreen` continuam verdes em `pt-BR` e passam a verificar as duas URLs `en-US` novas.
- No simulador em inglês, abrir *Settings → Privacy / Terms of Use / Support Center* e os links *Privacy Policy* e *Terms of Use* da tela de planos e confirmar que cada um abre a página em inglês correta.
- Atualizar as mesmas URLs nos passos 2, 4 e 9 de `docs/store/eua/roteiro-app-store-connect.md` e em `docs/store/textos-loja-en-US.md`.
