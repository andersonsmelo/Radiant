# TRI-A10 — retorno

- **Estado:** CONCLUÍDA, com os limites de "Não visto". Nenhum código nem conteúdo mudou.
- **Pode ligar o espanhol?** NÃO antes de corrigir os achados 1 e 2.
- **Branch e PR:** `trilha/a10-percurso-espanhol`, PR em rascunho com base em `trilha/a9-unidades-m33-m38` (número na resposta ao controlador)
- **Run do Loop:** `run-1798140201316-07687d65` (estado final e CI na resposta)

## Como foi medido

Em 2026-12-24, sobre o commit `b2091a5a`. iPhone 17 (iOS 26.5) criado para a task, com o aparelho em `es-MX`, e o dev client que
já existia, sem build novo. `ENABLE_SPANISH` ligada só no Metro, junto com as flags de tela da produção: retorno rico, decorações,
convites, liga e lembretes. Textos lidos na tela e na árvore de acessibilidade. As capturas estão em
`docs/evidence/2026-12-23-trilha-mais-15/tri-a10-espanhol/`.

**Como o aluno chega ao espanhol:** pelo idioma do aparelho. O app não tem escolha de idioma, nem na abertura nem nos ajustes.

## Achados

"Todos os idiomas" quer dizer que o código ou o texto-fonte é o mesmo; só o espanhol foi visto na tela.

| # | Tela e captura | Texto exato | Tipo | Gravidade | Causa e alcance |
| --- | --- | --- | --- | --- | --- |
| 1 | Erro em certo/errado e na rodada rápida (`44-m23-certo-errado-erro`, `45-m18-rodada-erro`) | "…no el brillo: **certo**; … procesamiento: **errado**"; "…es abducción: **verdadeiro**" | Português | Alta | `LessonFlowScreen.tsx:119` e `:146`, palavras fixas. São 91 itens de certo/errado e 27 rodadas em espanhol. O código é o mesmo em inglês, e as duas linhas estão na `main` |
| 2 | Diálogo com paciente (`30-m17-dialogo-retrato`) | "Sra. Marta" com o rosto do senhor grisalho | Retrato trocado | Alta | `castLooks.ts:195` só reconhece "Dona". Atinge 39 falas ou diálogos com "Sra."; em inglês, "Ms." cai na mesma regra, que está na `main`. Paula e Carla (3), sem tratamento, caem nela em todos os idiomas |
| 3 | Perfil, medalhas (`76-perfil`; só na acessibilidade) | "3 **estrelas**" (valor da medalha) | Português | Média | `JourneyMedal.tsx:95`, palavra fixa. Está na `main` |
| 4 | Decorações (`84-decoracoes`, `84b-decoracoes`) | "Marco Dorado… **Exclusiva**"; "Tarjeta Dorada… **Exclusivo**"; "Noche clara… **Bloqueado**" | Concordância | Média | `DecorationsScreen.tsx` usa o gênero do português. Em espanhol, marco é masculino, e insignia e tarjeta são femininas: os três grupos saem trocados |
| 5 | Assinatura (`60-assinatura`) | "$49.99 al año" e "4,17 US$ al mes" no mesmo cartão | Formato de preço | Média | O preço vem da loja; o equivalente mensal, de `Intl` com `es` (`SubscriptionScreen.tsx:45`). Visto com a loja dos EUA |
| 6 | Barra de abas (`03-trilha-topo`; só na acessibilidade) | "Estudiar, **tab, 1 of 2**" | Inglês | Média | Rótulo padrão do React Navigation no iOS. Todos os idiomas |
| 7 | Entrada da revisão (`85-repaso-fila`) | "**Unos 1 minuto.**" | Gramática | Média | `reviewQueueDescription`. Com um item, "unos" não concorda |
| 8 | Avaliação bloqueada (`93-aval-bloqueada`) | "**Faltan 1.**" | Gramática | Média | `checkpointLockedHint` não tem singular. O português tem o mesmo defeito |
| 9 | M36.01, diálogo (`20-m36-p5`) | "Nadie recibió la solicitud. **¿La omito?**" | Sentido | Média | "La" aponta para a solicitud. O português ("Omito?") pergunta se omite o episódio, e as respostas falam dele |
| 10 | Certo/errado, acerto (`44-m23-p5-retorno`) | "**Incorrecto: acertaste**" | Clareza | Baixa | O botão diz Correcto/Incorrecto, e a explicação começa com "Falso:". A rodada rápida já usa Verdadero/Falso |
| 11 | Privacidade (`98-privacidad-em-ingles`) | "Privacy Policy — RadTech Daily" | Inglês | Baixa | Já registrado na TRI-A2: a página em espanhol não existe. Termos e Centro de ayuda não foram abertos |
| 12 | Sem vidas (`51-sem-vidas`) | "Muestra de 30 minutos" | Naturalidade | Baixa | "Prueba" é o termo usual. O português diz o que ela faz: "Experimentar 30 min sem gastar vidas" |
| 13 | Trilha, faixa bloqueada (`04-faixa-bloqueada`) | "Se abre al completar Entrar en la profesión y cuidar al paciente" | Clareza | Baixa | Título que começa com verbo, sem aspas |
| 14 | Retorno do diálogo (`31-m17-dialogo-erro`) | "…bloqueadas**.;** Llamaré…"; na acessibilidade, "bloqueadas**.,** correcto" e "¿Qué sabemos**?.** Todavía" | Pontuação | Baixa | Junção de frases que já têm ponto. Todos os idiomas |
| 15 | M05.01, pergunta 1 (`10-m05-p3-pista`) | "En **M04** seguiste el recorrido del haz" | Código interno | Baixa | Nas telas vistas, a unidade não mostra esse código; a avaliação da M05 diz "unidad 1". 58 textos em cada idioma |
| 16 | M36.01, diálogo (`20-m36-p5`) | "contar el intercambio en el **turno**" e, abaixo, "**Turno** 1 de 2" | Ambiguidade | Baixa | Plantão e vez de falar são a mesma palavra |
| 17 | Link inexistente (`97-rota-inexistente`) | "Unmatched Route. Page could not be found." | Inglês | Baixa | Tela padrão do Expo Router. Só por link errado. Todos os idiomas |

## Fora do idioma, visto no caminho

- **Repaso vazio pelo link** (`91-repaso-vazio`): depois de concluir a única revisão, `/review` diz "Este contenido se actualizó… No hay
  elementos de repaso disponibles en el catálogo actual". O texto "Ningún repaso pendiente" existe no catálogo. Não vi se algum
  botão do app leva a esse estado.
- **"Unidad completada" em nó bloqueado** (`04-faixa-bloqueada`, `94-logro`): o título do marco aparece antes de a unidade
  acabar. Os três idiomas têm o mesmo título.
- **A Home reabriu na unidade "Esqueleto…"**, e não na M05 em andamento: parecido com o defeito já relatado na TRI-A9.

## O que não teve achado

- **Tratamento:** `tú` na interface e nas aulas, `usted` com paciente. Visto nas telas e procurado por expressão regular nas 291 aulas;
  nenhuma mistura.
- **Decimal:** vírgula, como pede o guia de estilo (§ 4), nas aulas e no laboratório ("1,5 m", "44,4 %"). A exceção é o achado 5.
- **Termo regional:** nenhuma lei, moeda ou órgão nas telas vistas. A busca achou "manual del ACR" (EUA) em quatro textos da M09, que
  também está em português e inglês.
- **Corte ou sobreposição:** nenhum botão estourou e nenhum texto se sobrepôs neste tamanho de tela. Na rodada rápida errada, o
  retorno é mais alto que a folha e fica cortado acima do botão; não testei se ele rola.

## Telas visitadas

| Parte | Capturas |
| --- | --- |
| Primeira abertura e primeira aula | `01-apresentacao`, `02-m01-abertura` |
| Trilha, faixa bloqueada, abas | `03-trilha-topo`, `04-faixa-bloqueada`, `71-trilha-em-andamento` |
| M05.01 inteira: dica, erro, vida perdida, acerto, conclusão com XP | `10-m05-*` |
| M36.01 inteira: três pausas do `explainer`, pergunta, diálogo, conclusão | `20-m36-*` |
| M17.06 até o diálogo com a Sra. Marta, errado de propósito | `30-m17-*`, `31-m17-dialogo-erro` |
| Avaliação: entrada, questão, reprovada, aprovada, bloqueada | `40-*` a `43-*`, `93-aval-bloqueada` |
| Outros formatos: bancada, certo/errado, lacunas, múltipla, rótulos, categorias, rodada, laboratório, riscos, comparação | `44-m23-*`, `45-m18-*`, `46-m26-*`, `47-m28-comparacao` |
| Sem vidas e assinatura (nada comprado) | `48-folha-vidas-home`, `51-sem-vidas`, `60-assinatura`, `61-assinatura-fim` |
| Missões, liga, perfil, decorações | `74-misiones`, `75-liga`, `76-perfil`, `84-*` |
| Ajustes, meta, créditos, licenças, privacidade | `80-*`, `81-*`, `92-meta`, `83-creditos`, `86-licencas`, `98-*` |
| Revisão, convite de lembrete, pedido de notificação do sistema | `85-*`, `87-*` a `91-*` |
| Marco da unidade, aula que não existe, rota que não existe | `94-logro`, `95-aula-invalida`, `97-rota-inexistente` |

## Não visto

- 282 das 291 aulas na tela. M05.01, M36.01, M18.04 e M26.04 foram até o fim; M17.06, M23.04 e M28.05, em parte. De M05.03 e M01.01
  só vi o começo. As demais passaram só pela busca de texto.
- Liga com posições: o simulador não tem Game Center. Vi só o convite para entrar.
- Celebração de unidade completa, marco recebido, amostra de 30 minutos ligada, estados de assinante e compra.
- "¿Continuar donde lo dejaste?" na abertura, falha de abertura e avisos de migração.
- Texto das notificações entregues, widgets e nome sob o ícone: pedem build nova ou permissão, que neguei.
- Termos de uso, Centro de ayuda e a loja de outro país.
- Android, aparelho físico, tela pequena, texto ampliado, VoiceOver ouvido e leitura por falante nativo.

## Riscos

- Os achados 1, 2 e 3 vêm de código que já está na `main`, fora da flag do espanhol. Pela leitura do código, o inglês tem os mesmos defeitos;
  não os reproduzi em inglês.
- As aulas foram abertas por link direto, sem destravar a trilha. Por isso a M18.04 terminou com "Sin XP en este intento".
- `98-privacidad-em-ingles` foi recortada para não versionar o contato que a página mostra.
