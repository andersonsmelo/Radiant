# TRI-A6 — retorno

- **Veredito:** PASSOU. Com o Skia 2.2.20 o tocador não derrubou o app.
- **Pode prosseguir?** SIM na branch, para o iOS. Ir às lojas pede build nova e decisão do dono.
- **Branch e PR:** `trilha/a6-skia-2-2-20`, PR em rascunho com base em
  `trilha/a5-explainer-em-video` (número na resposta ao controlador)
- **Run do Loop:** `run-1798110646477-209bdedc` (estado final na resposta)

## Tentativas e quedas

| Skia | Lançamentos frios | Aberturas | Quedas |
| --- | --- | --- | --- |
| 2.2.12, controle no mesmo dia e com o mesmo roteiro | 4 | 85 | 2 |
| 2.2.20 | 13 | 189 | 0 |

Sete dos 13 lançamentos incluíram avançar, voltar e repetir nas duas histórias. Um 14º não abriu o
app e não conta.

## O que mudou

- `package.json` e `package-lock.json`: `@shopify/react-native-skia` de 2.2.12 para 2.2.20.
- Revertido o `772045ac`: voltam o tocador, o botão "Repetir" e os testes, sem mudança.
- Guia de autoria, seção `explainer`: no iPhone toca; no Android é quadro parado.

## O defeito do protótipo não existe no app

O avanço que "não tocou" e o salto de quase 1 s vêm do `simctl io recordVideo`, que perde blocos
de tempo. Medido com o registro do relógio do app e com capturas avulsas: 55 trechos, nenhum
salto. Não mexi no tocador.

## Gate

`EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2, antes do `loop validate`: saída 0; 309 suítes e 4.786
testes, com `visual:qa:strict` sem regressão.

## Regressão do Skia

Bancada (exposição e colimação), ilustrações e trilha: zero pixels de diferença entre a 2.2.12 e a
2.2.20, com movimento reduzido. No app inteiro, a trilha e a bancada da m23-04 abriram.

## Aviso vermelho

É do Storybook: ele traz outra cópia do `react-native-safe-area-context`, e as duas registram a mesma
view. Já existe na `main` e não aparece no app.

## Evidência

`docs/evidence/2026-12-23-trilha-mais-15/`: `tri-a6-skia-2-2-20.md`, `tri-a6-alternancias.txt`,
`tri-a6-queda.txt` e `tri-a6-capturas/` (gravações `inverso-tocar.mp4` e `mediana-tocar.mp4`).

## Não verificado

- Aparelho físico, build de produção, Android, memória em uso longo.
- 13 dos 55 trechos não tiveram captura no meio, por carga da máquina.
- O destrutor da imagem no Skia ainda tem uma janela muito curta em que a textura pode cair na linha
  errada. Lido no código, não observado; a 2.4.21 é igual.
- Ilustrações em movimento comparadas entre as versões.
- O `explainer` dentro de uma aula: nenhuma aula publicada o usa.
- VoiceOver, tela pequena, texto ampliado, inglês e espanhol na tela.
- Nenhum defeito foi injetado nos testes que voltaram.

## O que a próxima task precisa saber

- `expo install --fix` volta o Skia para a 2.2.12, e a queda volta junto. Nada na branch impede.
- Gravação do simulador não serve para medir o tocador sem conferir se ela perdeu tempo.
- O dev client 1.7.0 foi devolvido ao simulador. O novo está em
  `radiant-app/ios/build/Build/Products/Debug-iphonesimulator/Radiant.app`, fora do git.
