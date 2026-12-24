# ADR — Abertura internacional: ondas 2 e 3

- **Data:** 2026-12-23
- **Decisor:** Anderson Melo (dono), na conversa com o controlador
- **Plano:** [abertura internacional](../plans/2026-12-19-abertura-internacional.md)
- **Antes desta:** [porta P1](ADR-2026-12-19-abertura-internacional-porta-p1.md)

## Contexto

A onda 1 foi ao ar em 2026-12-23, com a 1.9.0, em Canadá, Reino Unido, Austrália e
Filipinas. O dono pediu para fechar as ondas que faltam o quanto antes. A onda 3 não
tem impedimento na [matriz](../legal/internacional/matriz-de-conformidade.md). A
onda 2 dependia de duas decisões: a I5 (comerciante na União Europeia) e o nome em
Portugal (I6).

Medido no console em 2026-12-23, página "Conformidade do app": o app já estava
declarado como **não comerciante** no Regulamento dos Serviços Digitais.

## Decisões do dono

1. **I5 — União Europeia.** Abrir **como não comerciante**, com a declaração que já
   está no console. O dono recusou adiar e recusou declarar-se comerciante. O
   controlador avisou o risco antes da decisão: a matriz entende que quem vende
   assinatura é comerciante, a ficha na UE passa a avisar que os direitos do
   consumidor não se aplicam, e a Apple ou uma autoridade pode questionar. Sem
   parecer de advogado.
2. **Portugal — depois.** A Irlanda abre com a onda 3. Portugal espera duas coisas:
   uma ficha em português de Portugal com o nome `RadTech Daily`, por causa da marca
   europeia `RadiAnt DICOM Viewer` (EUTM `011826963`), e a seção do RGPD na política
   de privacidade em português.
3. **Onda 3 — abrir.** África do Sul, Índia, Nigéria, Angola e Moçambique abrem
   assim que os preços aprovados entrarem em vigor.

## Consequências

- Preços das ondas 2 e 3 agendados no console para 2026-12-24, com os valores da
  tabela aprovada em 2026-12-19, inclusive Portugal, que segue fechado.
- Angola e Moçambique devem mostrar a ficha em português, com o nome
  `Radiant — Radiologia`, pela decisão I6 de 2026-12-19. A página pública de cada um
  se lê depois da abertura.
- Portugal vira task própria: textos da ficha em `pt-PT`, seção do RGPD e uma versão
  nova do app para levar a ficha à revisão.

## Revisão do mesmo dia e execução

Decisões do dono em 2026-12-23, depois do texto acima:

- **A I6 mudou para Angola e Moçambique.** O app mostra `RadTech Daily` em todo
  português fora do Brasil; `Radiant — Radiologia` fica só no Brasil. O iOS escolhe a
  pasta `pt-PT` para qualquer português que não seja o do Brasil, então separar
  Portugal de Angola e Moçambique pediria código a mais para um nome que a marca
  europeia já desaconselha. A consequência "Angola e Moçambique com o nome
  `Radiant — Radiologia`", acima, deixa de valer.
- **Portugal, Angola e Moçambique esperam a 1.9.1**, que leva esse nome e a ficha
  `pt-PT`. Os três não abrem com a versão anterior.

Executado em 2026-12-24, com ordem do dono: 1.9.1 liberada e os sete países abertos de
uma vez (África do Sul, Índia, Nigéria, Irlanda, Portugal, Angola e Moçambique).
[Evidência](../evidence/2026-12-19-abertura-internacional/k-envio-1-9-1-e-ondas-2-3.md).

Duas correções do dia da abertura, 2026-12-24:

- **Preço de Angola e Moçambique.** Decisão do dono: USD 1,99 por mês e USD 14,99 por
  ano, a partir de 2026-12-25, no lugar de USD 29,99 e USD 149,99. O valor da tabela
  custava de 17% a 27% de um salário mínimo local por mês; no Brasil o preço é 1,2%.
- **A ficha desses dois países é a inglesa.** A página pública de Angola e de
  Moçambique mostra a ficha `en-GB`, não a `pt-PT`. O nome `RadTech Daily` é o mesmo
  nas duas fichas; o texto em português só aparece em Portugal.

## O que segue aberto

- A resposta "Competições" na classificação etária, com a Liga da semana no app.
- A ficha da loja ainda diz "tecnólogo" em português e "radiologic technology" em
  inglês; a troca decidida foi nas aulas.
- As palavras-chave em inglês sugeridas na INT-B2.
