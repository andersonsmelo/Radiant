# ADR 2026-12-23: trilha 15% maior, espanhol neutro e animação em código

- **Data:** 2026-12-23
- **Decisor:** o dono, em resposta a três perguntas do controlador nesta data.
- **Plano:** [`2026-12-23-trilha-mais-15.md`](../plans/2026-12-23-trilha-mais-15.md).

## Contexto

O dono pediu a trilha `rtg-2026` 15% maior, com conteúdo e animações mais variados,
formatos de entrega novos (diálogo, animação, vídeo), sem regionalização e em mais de
um idioma, com o trabalho dividido entre Opus 5.6, Codex e Antigravity. Em
2026-12-23 a trilha tinha 40 unidades, 253 aulas e 1.265 interações, em `pt-BR` e
`en-US`, e o app não tinha player de vídeo nem Lottie.

## Decisões

1. **Os 15% entram como 6 unidades novas** (cerca de 38 aulas e 190 interações), e
   não como aulas inseridas nas unidades atuais. Nenhuma aula publicada muda de lugar.
2. **O lote nasce em português, inglês e espanhol neutro.** O dono escolheu a opção
   sabendo que ela exige traduzir a interface e as 253 aulas atuais para o espanhol.
   Francês ficou de fora.
3. **"Vídeo" é animação explicativa em código**, no motor de diagramas existente, com
   legenda vinda dos textos da aula. Não entra MP4, narração nem dependência nova.
4. **Sem regionalização nos três idiomas:** nenhuma lei, órgão, moeda, marca ou
   sistema de saúde de um país; unidades no SI; fonte internacional.

## Consequências

- `AppLocale` ganha um terceiro idioma, e o resolvedor deixa de mandar aparelho em
  espanhol para o inglês. Isso revê o
  [ADR de localização de 2026-11-29](ADR-2026-11-29-localizacao-radiant.md) e o item
  "Idiomas novos: outro plano" do plano da abertura internacional.
- Entra um tipo de interação novo, `explainer`, com contrato no gerador e no
  verificador.
- Loja, documentos legais e nome do app em espanhol não foram decididos e ficam fora
  deste plano.

## Não decidido

- Os temas das 6 unidades (saem da task TRI-B1 e vão à porta P1).
- O nome do app em espanhol e o tratamento (`tú` ou `usted`).
- Em que versão do app o espanhol é publicado.
