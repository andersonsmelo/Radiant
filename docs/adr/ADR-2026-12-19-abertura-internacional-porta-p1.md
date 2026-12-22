# ADR 2026-12-19 — Abertura internacional: decisões da porta P1

- **Data:** 2026-12-19
- **Decisor:** Anderson Melo (dono), em conversa com o Claude (controlador); cada
  decisão foi a resposta dele a uma pergunta com recomendação
- **Estado:** aceita

## Contexto

A rodada 1 do [plano de abertura internacional](../plans/2026-12-19-abertura-internacional.md)
mediu o app, a conformidade e o mercado nos doze países
([app](../evidence/2026-12-19-abertura-internacional/a1-app-por-pais.md),
[conformidade](../legal/internacional/matriz-de-conformidade.md),
[mercado](../research/internacional/2026-12-19-mercado-e-terminologia.md)). A porta P1
fecha seis das oito decisões do plano.

## Decisões do dono

1. **I1 — países e ondas.** Os doze países ficam, nas quatro ondas do plano: Nova
   Zelândia (sonda); Canadá, Reino Unido, Austrália e Filipinas; Irlanda e Portugal;
   África do Sul, Índia, Nigéria, Angola e Moçambique.
2. **I2 — ficha nas lojas de inglês.** Se a sonda da Nova Zelândia mostrar a ficha em
   inglês, nada muda. Se mostrar em português, o idioma principal do app na loja
   passa a Inglês (EUA). Não se criam fichas por país.
3. **I3 — vocabulário das aulas.** As aulas deixam de dizer "técnico" e "tecnólogo" em
   radiologia e usam um termo genérico, igual em todos os países, nos dois idiomas.
   Não há variante por país.

   | Hoje | Passa a ser |
   | --- | --- |
   | "o tecnólogo" / "a tecnóloga" (a pessoa na cena) | "o profissional de imagem" / "a profissional de imagem" |
   | "tecnólogos em radiologia" (a profissão) | "profissionais de bioimagem e imagem diagnóstica" |
   | "technologist" | "imaging professional" |
   | "radiologic technologist" | "diagnostic imaging professional" |

   **Exceção, decidida pelo dono em 2026-12-22:** na unidade de radioterapia
   (`s-rt`) em português, quem posiciona o paciente e opera o aparelho de
   tratamento é "profissional de radioterapia". Radioterapia não é imagem, e o
   inglês da mesma unidade já dizia "radiation therapist". A descrição da
   população de um estudo citado ("a survey of radiographers") também fica como a
   fonte a escreve.

4. **I6 — nome.** `RadTech Daily` em inglês e "Radiant" em português. O nome em
   Portugal fica para a porta P2.
5. **I7 — versão nova.** Sai a 1.9.0 com três mudanças: a troca de termos da I3, a
   data sem ambiguidade em inglês e o widget no idioma do app. **A onda 1 não
   espera por ela.**
6. **I8 — Canadá.** Abre em inglês, sem francês.

## Consequências

- A I3 substitui, no vocabulário, o foco declarado em
  [ADR-2026-11-02](ADR-2026-11-02-reinicio-conteudo-e-foco-tecnologo.md): o conteúdo
  continua guiado pela mesma ementa, mas não nomeia mais a profissão pelo título
  brasileiro nem pelo americano.
- Medido em 2026-12-19 nas aulas-fonte (`content-manifest/rtg-2026/aulas`): 87
  trechos em português e 127 em inglês; na interface, 4. O termo novo é mais longo e
  parte das frases pede reescrita por causa do limite de tamanho. **Não medido:**
  quantas.
- `RadTech Daily` mantém no nome a referência que sai das aulas. Foi decisão
  consciente: o nome funciona como marca.
- A I8 apoia-se na leitura que um executor de IA fez da lei de Quebec, sem advogado.
  O risco residual na ficha e nas páginas só em inglês foi dito ao dono antes da
  decisão.
- A onda 1 depende de uma correção fora do app: a política de privacidade em inglês
  diz valer só para usuários nos Estados Unidos.

## O que segue aberto

I4 (preço por país) e I5 (comerciante na União Europeia), na porta P2. A sonda da
Nova Zelândia espera o preço em NZD e a ordem do dono.
