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

## O que segue aberto

- A resposta "Competições" na classificação etária, com a Liga da semana no app.
- A ficha da loja ainda diz "tecnólogo" em português e "radiologic technology" em
  inglês; a troca decidida foi nas aulas.
- As palavras-chave em inglês sugeridas na INT-B2.
