# Envio da 1.9.0 à revisão da Apple

Medido em 2026-12-22 pelo controlador, com a sessão e a ordem do dono. Cada item foi
lido de volta pela API interna do App Store Connect depois de salvar.

## Build

- `1.9.0 (25)`, build `afa16b58` do EAS, da `main` em `1ac650f3`, perfil `production`.
- Comando: `npx -y eas-cli@28.5.0 build --profile production --platform ios --auto-submit --no-wait`,
  no painel Terminal, com o login da Apple feito pelo dono, de uma worktree limpa
  (`.claude/worktrees/build-1-9-0`) com `npm ci` no Node 20.
- Certificado e perfis existentes dos dois alvos (app e widgets) reaproveitados;
  nenhum número de build perdido.
- Aviso da Apple no envio (código 90725): build feito com o SDK do iOS 26.2; a partir
  de abril de 2027 só entra build feito com o SDK do iOS 27.

## Versão no console

| Item | Valor lido de volta |
| --- | --- |
| Versão | `1.9.0`, liberação manual |
| Build | `25`, `VALID`, sem criptografia a declarar |
| Submissão | `f95c21f4`, `WAITING_FOR_REVIEW`, enviada em `2026-12-22T21:51:57Z`, um item (a versão) |
| Compartilhamento de localização | `false` |
| Encontros e relacionamentos | `false` |
| Classificação calculada | +13, a mesma de antes |
| Notas do revisor | as da 1.8.0, com o número trocado para 1.9.0 |

## Novidades aprovadas pelo dono

Português (Brasil):

```text
Radiant 1.9.0

• As aulas agora falam em "profissional de imagem", um termo que vale para quem estuda em qualquer país.
• Os widgets da tela de início seguem o idioma escolhido no app.
• A Revisão avisa "Nenhuma revisão pendente" quando não há nada para revisar.
• Descrições de imagem para leitor de tela deixaram de entregar a resposta em questões de tomografia e ressonância.
• Ajustes em duas questões das unidades 22 e 23.
```

Inglês:

```text
RadTech Daily 1.9.0

• Lessons now say "imaging professional," wording that fits learners in any country.
• Dates show the month by name, so they read the same everywhere.
• Home Screen Widgets follow the language you chose in the app.
• Review now says when there is nothing left to review.
• Image descriptions for screen readers no longer give away the answer in CT and MRI questions.
• Fixes to two questions in Units 22 and 23.
```

## O que o console mostrou

- A versão nova herda as novidades e as notas do revisor da anterior, nos dois idiomas.
- O questionário de classificação etária tem sete passos. As duas perguntas novas
  estão nos passos 1 e 2 e vinham sem resposta; "Próximo" só habilita com elas marcadas.
- O aviso do console dá 2027-01-15 como prazo dessas perguntas; o comunicado da Apple
  de 2026-11-02 dá 2027-01-12.
- "Adicionar para revisão", sem rascunho de envio aberto, mandou a versão à revisão
  em segundos. Era o que o dono tinha pedido; quem quiser conferir o rascunho antes
  precisa criá-lo por outro item primeiro.
- No painel estreito do navegador interno a barra lateral some. Emular 1440×900 a
  devolve, e o quadro de coordenadas dos cliques muda com o tamanho do painel: tire
  uma captura antes de cada clique por coordenada.

## Deixado como estava, à espera do dono

- "Competições" na classificação etária segue em "nenhum", embora o app tenha a Liga
  da semana.
- A ficha da loja ainda diz "tecnólogo" na descrição, no texto promocional e nas
  palavras-chave em português, e "radiologic technology" em inglês. A troca pedida
  pelo dono foi nas aulas.
- A sugestão de palavras-chave em inglês da INT-B2 não foi aplicada.

## Não verificado

- A 1.9.0 não foi vista em aparelho: widget no idioma do app, data em inglês e as
  telas das correções de conteúdo.
