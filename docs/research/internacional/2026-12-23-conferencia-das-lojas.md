# INT-C3 — Conferência pública das lojas em 23/12/2026

As cinco páginas exibiam **RadTech Daily 1.9.0**, classificação **13+** e os dez preços aprovados. A consulta pública do iTunes divergiu em todos os países. As tabelas avaliam a página e registram o lookup em linha separada.

## Critérios e fontes

- [Ficha aprovada](../../store/textos-loja-en-US.md), seções 1.1, 1.2, 1.5 e nomes das assinaturas. [Novidades em inglês](../../evidence/2026-12-19-abertura-internacional/k-envio-1-9-0.md) e [preços em vigor](../../store/ROTEIRO_ABERTURA_PAISES.md), incluindo o mensal atualizado da Nova Zelândia.
- [URLs em inglês](../../evidence/2026-12-19-abertura-internacional/a1-app-por-pais.md) e [referência etária de 13+](../../store/2026-08-08-ios-preflight.md). O idioma esperado é inglês. O código regional do HTML pode variar sem mudar o texto aprovado em en-US.
- Horários de Brasília (UTC−3) no fim de cada GET público, sem autenticação, em 23/12/2026. O endereço curto redirecionou para a ficha de mesmo país e ID. As duas leituras de cada par terminaram no mesmo segundo na rodada final.
- Comparei a descrição completa (3.134 caracteres na fonte) e as novidades completas (432 caracteres na fonte) com o texto da página após decodificar entidades HTML e uniformizar espaços e quebras. As tabelas reproduzem trechos. A versão é a primeira entrada do histórico. Os preços usam a moeda da respectiva loja.
- Conferi os endereços publicados no HTML, incluindo a ação de suporte nos dados da página. Não testei os destinos, compras ou downloads. O lookup vazio não permite inferir indisponibilidade na loja.

## Primeira leitura

Os quatro HTTP 404 iniciais foram transitórios e não entram na lista de defeitos. A consulta do iTunes retornou HTTP 200 em todos os casos.

| Loja | Página | Trecho | Lookup | Trecho |
|---|---|---|---|---|
| Canadá | 09:57:26 · 404 | `<!-- @@BODY@@ -->` | 09:57:27 | `"resultCount":0` |
| Reino Unido | 09:58:33 · 404 | `<!-- @@BODY@@ -->` | 09:58:34 | `"resultCount":0` |
| Austrália | 09:58:34 · 404 | `<!-- @@BODY@@ -->` | 09:58:35 | `"resultCount":0` |
| Filipinas | 09:58:35 · 404 | `<!-- @@BODY@@ -->` | 09:58:36 | `"resultCount":0` |
| Nova Zelândia | 09:58:32 · 200 | RadTech Daily 1.9.0 · 13+ | 09:58:32 | `version=1.8.0`, `contentAdvisoryRating=12+` |

## Leituras após a abertura

### Canadá (CA)

[Página da Apple](https://apps.apple.com/ca/app/id6797078156) às 10:24:22 · HTTP 200. [Lookup](https://itunes.apple.com/lookup?id=6797078156&country=ca) às 10:24:22 · HTTP 200.

| Campo | Esperado | Lido | Confere? |
|---|---|---|---|
| Nome | RadTech Daily | RadTech Daily | Sim |
| Subtítulo | Radiography Study & Review | Radiography Study & Review | Sim |
| Descrição | Ficha § 1.5 integral | “RadTech Daily is an educational study app…” | Sim, integral |
| Novidades | Seis itens aprovados | “Lessons now say "imaging professional,"…” | Sim, integral |
| Idioma da página | Inglês | `lang="en-CA"` | Sim |
| Versão | 1.9.0 | RadTech Daily 1.9.0 | Sim |
| Classificação | 13+ | Age Rating 13+ Years | Sim |
| Mensal | Unlimited Monthly · CAD 39.99 | Unlimited Monthly $39.99 | Sim |
| Anual | Unlimited Annual · CAD 199.99 | Unlimited Annual $199.99 | Sim |
| Privacidade | `https://saudediagnostica.com/radtech-daily/en/privacy/` | `https://saudediagnostica.com/radtech-daily/en/privacy/` | Sim |
| Suporte | `https://saudediagnostica.com/radtech-daily/en/support/` | `https://saudediagnostica.com/radtech-daily/en/support/` | Sim |
| Lookup | 1 registro · 1.9.0 · 13+ | “resultCount” = 0, “results” = [] | Não (1) |

### Reino Unido (GB)

[Página da Apple](https://apps.apple.com/gb/app/id6797078156) às 10:24:24 · HTTP 200. [Lookup](https://itunes.apple.com/lookup?id=6797078156&country=gb) às 10:24:24 · HTTP 200.

| Campo | Esperado | Lido | Confere? |
|---|---|---|---|
| Nome | RadTech Daily | RadTech Daily | Sim |
| Subtítulo | Radiography Study & Review | Radiography Study & Review | Sim |
| Descrição | Ficha § 1.5 integral | “RadTech Daily is an educational study app…” | Sim, integral |
| Novidades | Seis itens aprovados | “Lessons now say "imaging professional,"…” | Sim, integral |
| Idioma da página | Inglês | `lang="en-GB"` | Sim |
| Versão | 1.9.0 | RadTech Daily 1.9.0 | Sim |
| Classificação | 13+ | Age Rating 13+ Years | Sim |
| Mensal | Unlimited Monthly · GBP 29.99 | Unlimited Monthly £29.99 | Sim |
| Anual | Unlimited Annual · GBP 149.99 | Unlimited Annual £149.99 | Sim |
| Privacidade | `https://saudediagnostica.com/radtech-daily/en/privacy/` | `https://saudediagnostica.com/radtech-daily/en/privacy/` | Sim |
| Suporte | `https://saudediagnostica.com/radtech-daily/en/support/` | `https://saudediagnostica.com/radtech-daily/en/support/` | Sim |
| Lookup | 1 registro · 1.9.0 · 13+ | “resultCount” = 0, “results” = [] | Não (2) |

### Austrália (AU)

[Página da Apple](https://apps.apple.com/au/app/id6797078156) às 10:24:26 · HTTP 200. [Lookup](https://itunes.apple.com/lookup?id=6797078156&country=au) às 10:24:26 · HTTP 200.

| Campo | Esperado | Lido | Confere? |
|---|---|---|---|
| Nome | RadTech Daily | RadTech Daily | Sim |
| Subtítulo | Radiography Study & Review | Radiography Study & Review | Sim |
| Descrição | Ficha § 1.5 integral | “RadTech Daily is an educational study app…” | Sim, integral |
| Novidades | Seis itens aprovados | “Lessons now say "imaging professional,"…” | Sim, integral |
| Idioma da página | Inglês | `lang="en-AU"` | Sim |
| Versão | 1.9.0 | RadTech Daily 1.9.0 | Sim |
| Classificação | 13+ | Age Rating 13+ Years | Sim |
| Mensal | Unlimited Monthly · AUD 49.99 | Unlimited Monthly $49.99 | Sim |
| Anual | Unlimited Annual · AUD 249.99 | Unlimited Annual $249.99 | Sim |
| Privacidade | `https://saudediagnostica.com/radtech-daily/en/privacy/` | `https://saudediagnostica.com/radtech-daily/en/privacy/` | Sim |
| Suporte | `https://saudediagnostica.com/radtech-daily/en/support/` | `https://saudediagnostica.com/radtech-daily/en/support/` | Sim |
| Lookup | 1 registro · 1.9.0 · 13+ | “resultCount” = 0, “results” = [] | Não (3) |

### Filipinas (PH)

[Página da Apple](https://apps.apple.com/ph/app/id6797078156) às 10:24:28 · HTTP 200. [Lookup](https://itunes.apple.com/lookup?id=6797078156&country=ph) às 10:24:28 · HTTP 200.

| Campo | Esperado | Lido | Confere? |
|---|---|---|---|
| Nome | RadTech Daily | RadTech Daily | Sim |
| Subtítulo | Radiography Study & Review | Radiography Study & Review | Sim |
| Descrição | Ficha § 1.5 integral | “RadTech Daily is an educational study app…” | Sim, integral |
| Novidades | Seis itens aprovados | “Lessons now say "imaging professional,"…” | Sim, integral |
| Idioma da página | Inglês | `lang="en-GB"` | Sim |
| Versão | 1.9.0 | RadTech Daily 1.9.0 | Sim |
| Classificação | 13+ | Age Rating 13+ Years | Sim |
| Mensal | Unlimited Monthly · PHP 1490 | Unlimited Monthly ₱ 1,490.00 | Sim |
| Anual | Unlimited Annual · PHP 7490 | Unlimited Annual ₱ 7,490.00 | Sim |
| Privacidade | `https://saudediagnostica.com/radtech-daily/en/privacy/` | `https://saudediagnostica.com/radtech-daily/en/privacy/` | Sim |
| Suporte | `https://saudediagnostica.com/radtech-daily/en/support/` | `https://saudediagnostica.com/radtech-daily/en/support/` | Sim |
| Lookup | 1 registro · 1.9.0 · 13+ | “resultCount” = 0, “results” = [] | Não (4) |

### Nova Zelândia (NZ)

[Página da Apple](https://apps.apple.com/nz/app/id6797078156) às 10:24:30 · HTTP 200. [Lookup](https://itunes.apple.com/lookup?id=6797078156&country=nz) às 10:24:30 · HTTP 200.

| Campo | Esperado | Lido | Confere? |
|---|---|---|---|
| Nome | RadTech Daily | RadTech Daily | Sim |
| Subtítulo | Radiography Study & Review | Radiography Study & Review | Sim |
| Descrição | Ficha § 1.5 integral | “RadTech Daily is an educational study app…” | Sim, integral |
| Novidades | Seis itens aprovados | “Lessons now say "imaging professional,"…” | Sim, integral |
| Idioma da página | Inglês | `lang="en-AU"` | Sim |
| Versão | 1.9.0 | RadTech Daily 1.9.0 | Sim |
| Classificação | 13+ | Age Rating 13+ Years | Sim |
| Mensal | Unlimited Monthly · NZD 49.99 | Unlimited Monthly $49.99 | Sim |
| Anual | Unlimited Annual · NZD 249.99 | Unlimited Annual $249.99 | Sim |
| Privacidade | `https://saudediagnostica.com/radtech-daily/en/privacy/` | `https://saudediagnostica.com/radtech-daily/en/privacy/` | Sim |
| Suporte | `https://saudediagnostica.com/radtech-daily/en/support/` | `https://saudediagnostica.com/radtech-daily/en/support/` | Sim |
| Lookup | 1 registro · 1.9.0 · 13+ | 1 registro · RadTech Daily · 1.8.0 · 12+ · “Welcome to RadTech Daily 1.8.0” | Não (5 e 6) |

Na Nova Zelândia, o nome e a descrição do lookup conferem com a ficha. A descrição coincide caractere por caractere. O campo de idiomas do app lista EN e PT, distinto do idioma de exibição da página.

## Diferenças encontradas

1. Canadá, 10:24:22. O lookup não retornou o app exibido na página.
2. Reino Unido, 10:24:24. O lookup não retornou o app exibido na página.
3. Austrália, 10:24:26. O lookup não retornou o app exibido na página.
4. Filipinas, 10:24:28. O lookup não retornou o app exibido na página.
5. Nova Zelândia, 10:24:30. O lookup trouxe a versão e as novidades da 1.8.0. A página já mostrava a 1.9.0 nas duas leituras.
6. Nova Zelândia, 10:24:30. O lookup indicou 12+ e a página exibiu 13+, como às 09:58:32. A leitura pública não estabelece a causa dessas diferenças.
