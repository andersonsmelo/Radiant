# Envio e liberação da 1.9.1 e abertura das ondas 2 e 3

Medido em 2026-12-23 e 2026-12-24 pelo controlador, com a sessão e a ordem do dono em
cada passo. Cada item foi lido de volta pela API interna do App Store Connect depois
de salvar.

## Antes do envio (2026-12-23)

- PRs 162 (política em português com RGPD), 163 (ficha `pt-PT`) e 164 (INT-A4, nome
  `RadTech Daily` em todo português fora do Brasil, versão 1.9.1) mescladas:
  `dad8a153`, `f6248560` e `2376f559`.
- `docs/legal/politica-de-privacidade.html` publicada por SSH em
  `https://saudediagnostica.com/radiant/privacidade/`. SHA-256
  `029d7ad99976579601955e66b72f57d19da9b356fd1f39c5c50e170f299820e8` no repositório,
  no servidor e pela URL (200, sem redirecionar). A página anterior ficou em
  `~/backup-radiant-legal-2026-12-23/` no servidor.

## Build

- `1.9.1 (26)`, build `fd660463` do EAS, da `main` em `f6248560`, perfil `production`,
  pelo mesmo caminho da 1.9.0 (`eas-cli@28.5.0`, painel Terminal, login do dono,
  worktree `.claude/worktrees/build-1-9-0` com `npm ci` no Node 20).
- Certificado e perfis dos dois alvos reaproveitados; nenhum número de build perdido.
- No console: build `26`, `VALID`, sem criptografia a declarar.

## Versão 1.9.1 no console

| Item | Valor lido de volta |
| --- | --- |
| Versão | `1.9.1`, liberação manual, build `26` |
| Notas do revisor | as da 1.9.0, com o número trocado para 1.9.1 |
| Idioma novo da ficha | `pt-PT`: nome `RadTech Daily`, subtítulo `Radiologia em aulas curtas`, texto promocional (152), descrição (2206) e palavras-chave de [`textos-loja-pt-PT.md`](../../store/textos-loja-pt-PT.md) |
| URLs da ficha `pt-PT` | herdadas do Brasil: `/radiant/suporte/` e `/radiant/privacidade/` |
| Capturas de tela `pt-PT` | nenhuma enviada; a loja usa as do idioma principal (Brasil) |
| Grupo de assinaturas `pt-PT` | `RadTech Daily Ilimitado`, nome do app `RadTech Daily` |
| Assinaturas `pt-PT` | `Ilimitado mensal` e `Ilimitado anual`, descrição `Vidas ilimitadas e 3 decorações exclusivas de perfil.` |
| Submissão | `8631f1e1`, quatro itens (versão, duas assinaturas, grupo), enviada em `2026-12-23T21:18:26Z` |
| Aprovação | e-mail da Apple recebido em 2026-12-24, com os quatro itens aceitos |
| Liberação | 2026-12-24, pelo controlador com ordem do dono: `READY_FOR_DISTRIBUTION` |

## Novidades aprovadas pelo dono (2026-12-23)

`pt-PT`:

```text
RadTech Daily 1.9.1

• A aplicação passa a chamar-se RadTech Daily no ecrã principal e nos widgets, em dispositivos em português fora do Brasil.
• As aulas e o seu progresso não mudam.
```

`pt-BR`:

```text
Radiant 1.9.1

• Ajuste no nome do app para quem usa o iPhone em português fora do Brasil.
• Nada muda nas suas aulas nem no seu progresso.
```

`en-US`:

```text
RadTech Daily 1.9.1

• The app now shows the RadTech Daily name on devices set to Portuguese outside Brazil.
• No changes to your lessons or progress.
```

## Abertura dos sete países (2026-12-24)

Ordem do dono: "Abrir os sete". Sequência: liberar a 1.9.1, assinatura mensal,
assinatura anual, app.

Preços que o console mostrou na confirmação de cada assinatura, antes de salvar:

| País | Mensal | Anual |
| --- | --- | --- |
| África do Sul | ZAR 599,99 | ZAR 2.999,99 |
| Índia | INR 2.999,00 | INR 14.999,00 |
| Nigéria | NGN 49.900,00 | NGN 249.900,00 |
| Irlanda | EUR 34,99 | EUR 169,99 |
| Portugal | EUR 34,99 | EUR 169,99 |
| Angola | USD 29,99 | USD 149,99 |
| Moçambique | USD 29,99 | USD 149,99 |

Os sete países já abertos apareceram na mesma tela com os preços de antes, sem
mudança.

Lido de volta depois de salvar:

- as duas assinaturas disponíveis em 14 países: AGO, AUS, BRA, CAN, GBR, IND, IRL,
  MOZ, NGA, NZL, PHL, PRT, USA, ZAF;
- o app disponível nos sete de antes e em `PROCESSING_TO_AVAILABLE` nos sete novos.

## Páginas públicas, lidas às 09h55 de 2026-12-24

Lidas com `curl -sL` em `apps.apple.com/<cc>/app/id6797078156` (a URL sem o nome
responde 301 para a URL com o nome; sem `-L` a leitura nunca vê 200). Às 08h45, logo
depois da abertura, as sete respondiam 404. Às 09h55 as sete respondiam 200, com a
versão 1.9.1 e o nome `RadTech Daily`.

| País | Idioma da página | Assinaturas | Mensal | Anual |
| --- | --- | --- | --- | --- |
| África do Sul | `en-GB` | Unlimited Monthly / Annual | R 599,99 | R 2.999,99 |
| Índia | `en-GB` | Unlimited Monthly / Annual | ₹ 2.999 | ₹ 14.999 |
| Nigéria | `en-GB` | Unlimited Monthly / Annual | ₦ 49.900 | ₦ 249.900 |
| Irlanda | `en-GB` | Unlimited Monthly / Annual | € 34,99 | € 169,99 |
| Portugal | `pt-PT` | Ilimitado mensal / anual | 34,99 € | 169,99 € |
| Angola | `en-GB` | Unlimited Monthly / Annual | USD 29,99 | USD 149,99 |
| Moçambique | `en-GB` | Unlimited Monthly / Annual | USD 29,99 | USD 149,99 |

- **Angola e Moçambique mostram a ficha em inglês**, com o subtítulo
  `Radiography Study & Review`, e não a ficha `pt-PT`. A loja desses dois países não
  serve a ficha em português. O ADR previa ficha em português neles.
- Portugal mostra a ficha `pt-PT`, com o subtítulo `Radiologia em aulas curtas`.
- O histórico de versões das sete páginas traz as notas antigas em português do
  Brasil, com "Radiant" e "Radiant Ilimitado". Nota de versão publicada não se edita.

## Preço de Angola e Moçambique corrigido no mesmo dia

O dono considerou USD 29,99 e USD 149,99 altos demais para os dois países e pediu a
comparação com a renda local. A conta, com dados de pesquisa na web (câmbios
aproximados):

| País | Salário mínimo | USD 29,99 por mês equivale a |
| --- | --- | --- |
| Angola | 100.000 Kz | cerca de 27% do mínimo, ~52 horas de trabalho |
| Moçambique (serviços) | 10.845 MT | cerca de 17% do mínimo, ~33 horas |
| Brasil, para comparar | R$ 1.621 | R$ 19,90 é 1,2% do mínimo, ~3 horas |

Com ordem do dono ("Agendar US$ 1,99"), agendado no console em 2026-12-24, pelo
"Planejar alteração de preço da assinatura", só com Angola e Moçambique marcados:

| Assinatura | Antes | Novo, a partir de 2026-12-25 |
| --- | --- | --- |
| Mensal | USD 29,99 | USD 1,99 |
| Anual | USD 149,99 | USD 14,99 |

A confirmação do console listou só os dois países, com "Abaixa de $ 29,99 para
$ 1,99" e "Abaixa de $ 149,99 para $ 14,99". Lido de volta pela API interna: nas duas
assinaturas, Angola e Moçambique têm o preço de 2026-12-24 (29,99 e 149,99) e o de
2026-12-25 (1,99 e 14,99). O console avisa que assinante ativo com preço mais alto
passa a renovar pelo mais baixo. Até a virada do dia 25, as duas lojas vendem pelo
preço antigo.

## O que não foi medido

- **Preço novo na página pública de Angola e Moçambique.** Entra em 2026-12-25; não
  lido.
- **A mesma conta de renda para Índia e Nigéria.** Não feita.
- **Nome sob o ícone e widget em português fora do Brasil.** Não visto em iPhone. A
  escolha da pasta de idioma foi medida no macOS (INT-A4).
- **Compra em conta de qualquer um dos sete países.** Não feita.
- **Capturas de tela em Portugal, Angola e Moçambique.** São as do Brasil, que mostram
  "Radiant", numa ficha de nome `RadTech Daily`.
