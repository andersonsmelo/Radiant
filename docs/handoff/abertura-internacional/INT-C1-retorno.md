# INT-C1 — retorno
- **Estado:** PARCIAL
- **Pode prosseguir?** COM RESSALVAS — preços comparáveis, alcance nacional incompleto.
- **Branch e PR:** `int/c1-mercado-e-terminologia`, [PR contra main](https://github.com/andersonsmelo/Radiant/pulls?q=is%3Apr+head%3Aint%2Fc1-mercado-e-terminologia), depende da #138.
- **Run do Loop:** `run-1797712712707-3b56d216`, validado e fechado.
## Feito
Pesquisa de 12 mercados iOS com terminologia, formação, registro, buscas e preços mensais. Reino Unido, Canadá e Austrália lideram os recortes observados.
## Arquivos alterados
- `docs/research/internacional/2026-12-19-mercado-e-terminologia.md`
- `docs/handoff/abertura-internacional/INT-C1-retorno.md`
## Documentação atualizada
Somente pesquisa e retorno.
## Verificação (comando e resultado, com números)
`curl` e Python em 19/12/2026 confirmaram 36 preços públicos e 12 séries móveis. A tabela tem 12 cenários. `caffeinate -i node scripts/loop/fechar.mjs` concluiu a validação e o fechamento.
## Problemas encontrados
Carga de um minuto acima de 20 com renders ativos. Aguardei até 4,95.
## Desvios do pedido e por quê
Usei recortes locais e fluxos quando faltaram totais nacionais. Moçambique usa uma contagem histórica do MISAU.
## Não feito ou não verificado
Totais nacionais de estudantes, alguns exames e registros, posse de iPhone por profissão e compreensão com usuários locais.
## Decisões que esperam o dono
I1, I3 e I4 permanecem com o dono.
## O que a próxima task precisa saber
A posição da Índia reflete centros rurais. Filipinas usa aprovados e Angola usa matrículas de uma escola. Não usar esses recortes para excluir países.
