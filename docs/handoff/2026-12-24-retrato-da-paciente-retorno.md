# Retrato da paciente por tratamento: retorno (2026-12-24)

Executor: Claude Opus. Branch: `fix/retrato-da-paciente-por-tratamento`, sobre a `main`.

## O defeito e a correção

`castLookFor` (`radiant-app/src/ui/characters/cast/castLooks.ts`) só reconhecia "Dona".
Em inglês, a mesma personagem é "Ms. Marta"; em espanhol, "Sra. Marta". As duas saíam
com o retrato do senhor. A regra passou de `/^dona\s/iu` para
`/^(?:dona|ms\.?|sra\.?)\s/iu`. O único chamador de produção é o `CastAvatar`.

## Tratamentos encontrados

Falas e conversas com `speaker: paciente` nas aulas de `content-manifest/rtg-2026/aulas`.
O espanhol foi lido em `origin/trilha/a7-espanhol-lote-2`, ainda fora da `main`.

| Idioma | Feminino | Masculino | Sem tratamento | Total |
|---|---|---|---|---|
| pt-BR | Dona: 39 | Seu: 26 | Paula 2, Carla 1 | 68 |
| en-US | Ms.: 39 | Mr.: 26 | Paula 2, Carla 1 | 68 |
| es | Sra.: 25 | Sr.: 19 | Paula 2, Carla 1 | 47 |

"Mrs.", "Miss", "Señora" e "Doña" não aparecem e ficaram fora da regra.

## Evidência

- [Vermelho e verde](../evidence/2026-12-24-retrato-da-paciente/vermelho-e-verde.txt):
  com a regra antiga, 4 testes falham ("Ms. Marta", "Ms Marta", "Sra. Marta", "Sra Marta");
  com a nova, os 13 passam. Os masculinos, o nome vazio e a falta de nome ficam com o senhor.
- [Captura em inglês](../evidence/2026-12-24-retrato-da-paciente/ms-marta-en.png): aula 04
  da M01, "Ms. Marta" com o retrato da paciente. iPhone 17 simulado, iOS 26.5, dev client
  existente e Metro com este código.
- Gate `EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2: saída 0, 305 suítes e 4730 testes.
  Medido com o Skia 2.2.20 no `node_modules`; a `main` pede 2.2.12. O CI da PR é a medida
  que vale.

## Pendente, para decisão

- **Paula e Carla continuam com o retrato do senhor, nos três idiomas.** Elas não têm
  tratamento no nome. Paula é a gestante da M27; Carla, na M16, responde sobre gestação na ficha. O defeito é anterior a
  esta correção e já existe em pt-BR. Resolver pede uma escolha: dar tratamento ao nome no
  conteúdo ou adotar outro critério no código.
- Não verificado: a tela em espanhol, que ainda não está na `main`; o Android; e as outras
  aulas em inglês, uma a uma.
