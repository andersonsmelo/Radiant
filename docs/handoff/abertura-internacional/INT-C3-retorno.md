# INT-C3 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — as cinco fichas conferem, mas os lookups divergem.
- **Branch e PR:** `int/c3-conferencia-das-lojas`, PR em rascunho contra `main`.
- **Run do Loop:** `run-1798032294415-1f637275`, resultado final registrado na PR após a validação.

## Feito

Em 23/12/2026, entre 10:24:22 e 10:24:30 de Brasília, as cinco páginas exibiram 1.9.0 e 13+. Os dez preços e os nomes das assinaturas conferem.

## Arquivos alterados

- `docs/research/internacional/2026-12-23-conferencia-das-lojas.md`
- `docs/handoff/abertura-internacional/INT-C3-retorno.md`

## Documentação atualizada

[Conferência por loja](../../research/internacional/2026-12-23-conferencia-das-lojas.md) com horários, trechos e seis diferenças numeradas.

## Verificação

Duas rodadas de cinco páginas e cinco lookups via `curl -LsS`. Na segunda, 10/10 respostas HTTP 200. Descrição e novidades completas conferidas em 5/5 páginas, assim como nome, subtítulo, idioma e URLs de privacidade e suporte.

## Problemas encontrados

Os 404 iniciais desapareceram. Os lookups de CA, GB, AU e PH retornaram zero registros. Na NZ, o lookup informou 1.8.0 e 12+ nas duas leituras.

## Desvios do pedido e por quê

Nenhum. Os 404 iniciais foram registrados como transitórios, conforme orientação do controlador.

## Não feito ou não verificado

Sem login, console, compra, download, alteração da ficha ou merge.

## Decisões que esperam o dono

Nenhuma para concluir a conferência pública.

## O que a próxima task precisa saber

Reconsultar os lookups antes de usá-los como referência de disponibilidade, versão ou classificação.
