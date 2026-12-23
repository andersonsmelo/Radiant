# INT-C5 — retorno

- **Estado:** CONCLUÍDA para revisão editorial.
- **Pode prosseguir?** COM RESSALVAS — a publicação em Portugal depende da política em português, da confirmação do nome após a instalação e de nova submissão.
- **Branch e PR:** `int/c5-ficha-pt-pt`, rascunho contra `main`.
- **Run do Loop:** `run-1798034937289-babdf1e1`, resultado final na PR após a validação.

## Feito

Onze campos em português europeu para RadTech Daily, com a situação do punho da primeira aula. A ficha informa que o conteúdo em português da aplicação segue a variante brasileira.

## Arquivos alterados

- `docs/store/textos-loja-pt-PT.md`
- `docs/handoff/abertura-internacional/INT-C5-retorno.md`

## Documentação atualizada

A [ficha portuguesa](../../store/textos-loja-pt-PT.md) reúne os textos, as contagens, os comandos de pesquisa e as referências ao código.

## Verificação

O script Python da ficha aprovou 11/11 campos, sem termos vedados. Subtítulo com 26 caracteres, palavras-chave com 92 (96 bytes), promoção com 152, descrição com 2.206 e novidades com 449. As descrições das subscrições têm 53 caracteres cada. Os comandos `grep` confirmaram 40 unidades, 253 aulas, limite de 5 vidas, amostra única de 30 minutos, Liga, widgets e 3 decorações exclusivas.

## Problemas encontrados

O endereço brasileiro de privacidade contém a marca excluída. O código associa o português de Portugal ao catálogo brasileiro.

## Desvios do pedido e por quê

O endereço de privacidade da ficha brasileira ficou fora dos campos para respeitar a restrição de marca. Mantive os termos padrão da Apple.

## Não feito ou não verificado

Sem acesso ao App Store Connect. Não confirmei preço em euros, compra, apresentação no dispositivo, terminologia com leitores locais ou aceitação pela loja.

## Decisões que esperam o dono

Aprovar a redação e confirmar o nome apresentado no dispositivo e o endereço da política portuguesa.

## O que a próxima task precisa saber

A INT-B4 trata do RGPD. Rever as novidades quando a versão de submissão estiver definida.
