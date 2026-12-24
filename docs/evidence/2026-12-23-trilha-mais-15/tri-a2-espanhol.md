# TRI-A2 — espanhol atrás de `ENABLE_SPANISH`: evidência

Medido em 2026-12-23, na branch `trilha/a2-espanhol-atras-de-flag`, Node 20.20.2.

## A chave

| Aparelho | Chave desligada (padrão) | Chave ligada |
| --- | --- | --- |
| `es`, `es-MX`, `es-419` | `en-US`, como antes | `es` |
| `es-MX`, depois `pt-BR` | `pt-BR`, como antes | `es` |
| `pt-BR`, depois `es-MX` | `pt-BR` | `pt-BR` |

Testes em `radiant-app/src/localization/spanish.test.tsx`, nos dois estados. Cobrem a tela, o lembrete e os
recursos nativos; o argumento de lançamento está em `localeLaunchArgument.test.ts`.

Configuração nativa, com `EXPO_PUBLIC_ENABLE_SPANISH=<valor> npx expo config --type introspect --json`:

- `false`: `CFBundleLocalizations` é `pt-BR, en-US, pt-PT`, sem `es` em `locales`;
- `true`: entra `es` nas duas listas.

## Capturas no simulador

Simulador `Radiant EUA-A2 local` (iOS 26.5), dev client 1.7.0 com o JavaScript desta branch pelo Metro. O idioma
veio da lista do aparelho (`AppleLanguages: (es-MX)`), e não do argumento `radiantLocale`. Pasta `tri-a2-capturas/`:

| Arquivo | O que mostra |
| --- | --- |
| `interface-trilha.png` | trilha em espanhol, chave ligada |
| `aula-cena.png`, `aula-questao.png`, `aula-retorno.png` | aula 1 da m01: cena, pergunta e retorno do acerto |
| `interface-ajustes.png` | Ajustes |
| `interface-assinatura.png` | tela da assinatura, no estado de loja sem resposta |
| `flag-desligada.png` | o mesmo aparelho em `es-MX`, com a chave desligada: trilha em inglês |

O dev client é de uma build antiga. Nome sob o ícone, pedido de notificação e widget em espanhol não aparecem nele.

## Gerador e verificador

- Com o laço de idiomas pronto e antes de existir `aulas/es/`, `build-rtg-batches.mjs --check` passou: os lotes
  `en-US` e `pt-BR` são os mesmos, byte a byte.
- Com `aulas/es/m01.json`, o gerador criou três arquivos, em `batches/locales/es/`, e não mudou nenhum outro.
- `aulas/es/m01.json` é cópia sem alteração de `docs/content/es/amostra/m01.json`
  (`origin/trilha/c1-espanhol-neutro`) e passa nas regras novas.
- 86 defeitos injetados, todos reprovados: `tri-a2-vermelho.txt`.

## Widget (Swift)

`swiftc -typecheck` contra o SDK do simulador passou. `widgetLanguage` foi executada fora do app em dez listas de
idiomas, com e sem espanhol, e as dez deram o esperado. O widget não foi visto em tela.

## Quanto foi traduzido

| Texto | Chaves |
| --- | ---: |
| Catálogo da interface | 1.005 |
| Descrições de diagramas | 90 |
| Descrições de imagens | 22 |
| Créditos (descrição e modificação) | 48 entradas, 96 textos |

Contêm ao menos um termo "não verificado" do glossário: 368 chaves do catálogo, 10 diagramas e 3 créditos. A conta é
automática, por busca dos termos da seção 6 do glossário nos textos. Os mais comuns são lección, repaso, ruta,
unidad, vidas, racha e XP. É uma aproximação: um termo comum como "continuar" conta em qualquer frase.
