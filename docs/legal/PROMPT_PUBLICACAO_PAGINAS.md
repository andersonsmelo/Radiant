# Publicação das páginas legais do Radiant — pacote de entrega

**Para que serve:** hospedar as duas páginas legais obrigatórias do Radiant no
domínio `saudediagnostica.com`, destravando as tasks **L2.3 (A4)** e **L2.8 (E5)**
do [plano de closed testing](../plans/2026-07-29-android-closed-testing-plan.md).
Sem as duas URLs respondendo, a ficha do Play e a do App Store não fecham.

**Estado medido em 2026-07-29:** ambas as URLs retornam **HTTP 404**. As páginas
existem prontas neste repositório e nunca foram publicadas.

## Como usar

1. Anexe os dois arquivos à conversa com a IA que cuida do site:
   - `docs/legal/politica-de-privacidade.html`
   - `docs/legal/pagina-de-suporte.html`
2. Copie o bloco **PROMPT** abaixo (da linha de abertura até o fim) e envie. O
   prompt já embute o HTML completo das duas páginas, então funciona mesmo se os
   anexos não passarem.
3. Quando ela responder, me avise — eu verifico as duas URLs de fora e confirmo
   que estão publicadas de verdade, não só que alguém disse que subiu.

**Atualizado em 2026-10-19:** as duas páginas passaram a explicar o backup do
sistema (iCloud e Google) e como zerar o progresso em cada plataforma
([ADR](../adr/ADR-2026-10-19-recuperacao-local-backup-schema-e-reset.md)). A versão
no ar continua a de 2026-07-29 até ser republicada.

**Atualizado em 2026-11-16:** a política ganhou a seção 4.3, sobre a liga da
semana pelo Game Center da Apple, e foi publicada no mesmo dia por SSH
(`sd-hostgator`, em `public_html/radiant/privacidade/index.html`), com o
SHA-256 abaixo conferido no servidor e pela URL. A página de suporte no ar
continua a de 2026-07-29.

**Atualizado em 2026-12-19:** a política passou a descrever o Backup no iCloud
opcional (CloudKit, banco privado da conta do usuário), que o app tem desde a
1.7 e a página não citava: parágrafo novo na seção 3.1, seção 4.5, e ajustes nas
seções 1, 5, 7, 8 e 12. Texto aprovado pelo dono na conversa e publicado em
`2026-12-19`.

**Atualizado em 2026-12-21 (`INT-B2`):** a página de suporte em português
(`pagina-de-suporte.md` / `pagina-de-suporte.html`) foi alinhada ao app atual
(`1.8.0`), incluindo o **Backup no iCloud** opcional, assinatura `Radiant Ilimitado`
(e amostra única de 30 minutos), reembolso via Apple (`reportaproblem.apple.com`,
sem restringir direitos do consumidor), Liga da semana (Game Center), acessibilidade,
créditos e licenças. **Pendente de publicação pelo dono** (a página no ar em
`https://saudediagnostica.com/radiant/suporte/` seguia na versão de `2026-07-29`,
medido em `2026-12-21`).

**Publicadas em 2026-12-22 por SSH, com ordem do dono na conversa:** os três `index.html` foram sobrescritos em `sd-hostgator`, e os SHA-256 lidos no servidor e pela URL pública (HTTP 200, sem redirecionar) são os deste repositório: privacidade em inglês `99aa9481…`, suporte em inglês `df7e228b…`, suporte em português `d56341df…`. As versões anteriores ficaram em `~/backup-radiant-legal-2026-12-22/`, fora da pasta pública.

**Atualizado em 2026-12-23 (`INT-B4`):** a política de privacidade em português
(`politica-de-privacidade.md` / `politica-de-privacidade.html`) recebeu a
cobertura para leitores em **Portugal e na União Europeia** — **RGPD**
(Regulamento (UE) 2016/679) e **Lei n.º 58/2019**, identificação do responsável
pelo tratamento e canal de contacto, bases legais para e-mails de suporte,
direitos do titular, direito de reclamação à **CNPD** (com morada e URL
oficiais), idade de consentimento digital em Portugal (**13 anos**) e
transferência internacional — mantendo integralmente o texto brasileiro da LGPD,
alinhando os itens locais do HTML ao `.md` (40 unidades, decorações e amostra de
30 minutos) e respeitando a declaração de **não comerciante** na UE. **Pendente
de publicação pelo dono** (a página no ar em
`https://saudediagnostica.com/radiant/privacidade/` segue na versão de
`2026-12-19`, SHA-256 `9f04d312…`, até aprovação e ordem do dono).

**Checksums das fontes (SHA-256).** Servem para detectar divergência entre o que
está aqui e o que foi publicado:

| Arquivo | SHA-256 |
| --- | --- |
| `politica-de-privacidade.html` | `029d7ad99976579601955e66b72f57d19da9b356fd1f39c5c50e170f299820e8` |
| `pagina-de-suporte.html` | `d56341df53a962c9dbbe7572d3d8633720bef0dfc0a4babbdeda96a8a6ee0d6b` |

---

# PROMPT — copie daqui para baixo

Preciso publicar duas páginas estáticas no site **saudediagnostica.com**. Elas são
as páginas legais obrigatórias de um aplicativo que vai para a App Store e para o
Google Play, e os revisores das duas lojas vão abrir essas URLs. O HTML completo
das duas está no fim desta mensagem.

## As duas URLs, exatamente assim

| Página | URL final |
| --- | --- |
| Política de Privacidade | `https://saudediagnostica.com/radiant/privacidade` |
| Página de Suporte | `https://saudediagnostica.com/radiant/suporte` |

Os endereços não são negociáveis: eles já estão escritos dentro do próprio HTML
(as páginas linkam uma para a outra) e vão ser preenchidos nos formulários das
lojas. Se por alguma limitação do site o caminho tiver de mudar, **me avise antes
de publicar** em vez de escolher outro caminho — eu preciso atualizar o HTML e os
metadados das lojas junto.

## Critérios de aceite

Cada URL precisa satisfazer todos estes pontos:

1. **HTTP 200 direto**, sem cadeia de redirecionamento. Se o site normaliza barra
   final, faça `/radiant/privacidade` e `/radiant/privacidade/` chegarem à mesma
   página (uma pode redirecionar para a outra, mas só um salto).
2. **Público e anônimo.** Os revisores da Apple e do Google abrem a URL sem login,
   de fora do Brasil, às vezes por robô. Nada de área logada, senha, captcha,
   geobloqueio ou muro de e-mail.
3. **Conteúdo visível sem interação.** Se o site tem banner de cookies ou consent
   wall, o texto da página precisa estar legível por trás dele. Uma página que só
   mostra o conteúdo depois de aceitar cookies é reprovada como "sem política".
4. **Indexável:** sem `noindex` e sem bloqueio de `/radiant/` no `robots.txt`. O
   HTML já traz `<meta name="robots" content="index,follow">`.
5. **UTF-8 e `lang="pt-BR"`** preservados — o texto tem acentuação, e codificação
   errada quebra a leitura.
6. **Os links internos entre as duas páginas precisam funcionar.** A página de
   suporte aponta para a de privacidade em dois lugares, com URL absoluta.
7. **Responsivo e legível no celular.** O CSS já está embutido no `<head>`; não há
   arquivo externo, fonte remota nem script — e não precisa haver.

## O que você pode e o que você não pode mudar

**Pode:** envolver o conteúdo no cabeçalho/rodapé/navegação padrão do site,
ajustar o estilo para casar com a identidade do saudediagnostica.com, e adaptar o
formato ao CMS (página, post ou arquivo estático — o que for mais simples de
manter).

**Não pode:** alterar, resumir, reordenar ou "melhorar" o **texto** das páginas.
Ele é jurídico e está amarrado, frase a frase, às declarações de **Data Safety**
(Google) e **Privacy Labels** (Apple) que já foram preenchidas. Divergência entre
o que a política diz e o que foi declarado no console é motivo de reprovação. Isso
inclui a data "Última atualização: 29 de julho de 2026", o nome do controlador, o
e-mail de contato e o aviso de que o app é educacional. Se algo no texto parecer
errado, **me diga em vez de corrigir**.

## O que me responder

Quando terminar, me mande:

- as duas URLs finais publicadas;
- o código HTTP que cada uma devolve numa requisição anônima;
- se você envolveu o conteúdo em algum template do site, e qual;
- qualquer coisa que você teve de mudar, e o motivo.

---

## Arquivo 1 — Política de Privacidade, em `/radiant/privacidade`

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index,follow">
<title>Política de Privacidade — Radiant</title>
<style>
  :root { --ink:#1a1a2e; --muted:#555; --accent:#2155FF; --line:#e6e8ef; --bg:#ffffff; }
  * { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; }
  body {
    margin: 0; background: var(--bg); color: var(--ink);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.65; font-size: 17px;
  }
  .wrap { max-width: 720px; margin: 0 auto; padding: 48px 24px 80px; }
  header { border-bottom: 1px solid var(--line); padding-bottom: 24px; margin-bottom: 32px; }
  h1 { font-size: 1.9rem; line-height: 1.2; margin: 0 0 8px; letter-spacing: -0.01em; }
  h2 { font-size: 1.25rem; margin: 40px 0 12px; letter-spacing: -0.01em; }
  h3 { font-size: 1.05rem; margin: 24px 0 8px; }
  p, li { color: var(--ink); }
  .meta { color: var(--muted); font-size: 0.95rem; margin: 4px 0; }
  .meta strong { color: var(--ink); }
  .lead { font-size: 1.05rem; }
  a { color: var(--accent); text-decoration: none; }
  a:hover { text-decoration: underline; }
  ul { padding-left: 22px; }
  li { margin: 6px 0; }
  .note {
    background: #f5f7ff; border: 1px solid var(--line); border-radius: 12px;
    padding: 14px 18px; color: var(--muted); font-size: 0.95rem; margin: 24px 0;
  }
  hr { border: none; border-top: 1px solid var(--line); margin: 40px 0; }
  .disclaimer { color: var(--muted); font-size: 0.95rem; font-style: italic; }
  footer { margin-top: 48px; color: var(--muted); font-size: 0.9rem; }
  @media (prefers-color-scheme: dark) {
    :root { --ink:#eef0f6; --muted:#a7abbd; --line:#2a2d3a; --bg:#0f1017; }
    .note { background:#171a26; }
  }
  code { font-size: 0.92em; }
</style>
</head>
<body>
<main class="wrap">
  <header>
    <h1>Política de Privacidade do Radiant</h1>
    <p class="meta"><strong>Aplicativo:</strong> Radiant — aplicativo educacional de radiologia (disponibilizado na App Store em Portugal sob o nome RadTech Daily)</p>
    <p class="meta"><strong>Última atualização:</strong> 23 de dezembro de 2026</p>
    <p class="meta"><strong>Controlador dos dados (LGPD) / Responsável pelo tratamento (RGPD):</strong> Anderson Melo (pessoa física, desenvolvedor individual residente no Brasil)</p>
    <p class="meta"><strong>Contato para privacidade e reclamações:</strong> <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a></p>
  </header>

  <h2>1. Resumo em uma frase</h2>
  <p class="lead">O Radiant é um aplicativo <strong>local-first</strong>: ele funciona sem conta e, na configuração distribuída nas lojas, <strong>os seus dados de estudo ficam no seu dispositivo</strong> (e, se você ligar o Backup no iCloud ou se o backup do sistema estiver ativo, na sua própria conta Apple ou Google) e não são enviados para nós nem vendidos a terceiros.</p>

  <h2>2. Quem somos</h2>
  <p>O Radiant é um app educacional para estudo de radiologia. O responsável pelo tratamento de dados (controlador, nos termos da Lei Geral de Proteção de Dados — LGPD, Lei nº 13.709/2018) é <strong>Anderson Melo</strong>, que pode ser contatado pelo e-mail <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a> para qualquer assunto de privacidade.</p>
  <p><strong>Aplicação em Portugal e na União Europeia (RGPD).</strong> Esta política aplica-se também aos utilizadores em <strong>Portugal</strong> e nos demais países da União Europeia e do Espaço Económico Europeu (onde o aplicativo pode ser apresentado na App Store sob o nome <strong>RadTech Daily</strong>). Para efeitos do <strong>Regulamento Geral sobre a Proteção de Dados — RGPD</strong> (Regulamento (UE) 2016/679) e da <strong>Lei n.º 58/2019</strong>, de 8 de agosto (que assegura a execução do RGPD em Portugal), o <strong>responsável pelo tratamento</strong> é <strong>Anderson Melo</strong> (pessoa física, desenvolvedor individual residente no Brasil), contactável pelo endereço de e-mail <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a> para quaisquer questões de privacidade, exercício de direitos ou reclamações.</p>

  <h2>3. O que o app trata e onde isso fica</h2>
  <h3>3.1. Dados que ficam no seu dispositivo</h3>
  <p>O app guarda as informações abaixo <strong>localmente</strong>, no armazenamento privado do próprio aplicativo (sandbox do sistema operacional). Elas <strong>não são transmitidas para nós</strong>:</p>
  <ul>
    <li><strong>Progresso de aprendizado</strong>: unidades, lições, quizzes, revisões, checkpoints e caderno de erros ao longo da trilha de tecnologia em radiologia e especialidades de imagem (40 unidades).</li>
    <li><strong>Gamificação</strong>: XP, sequência de dias (streak), "vidas", conquistas e decorações do perfil.</li>
    <li><strong>Preferências de onboarding</strong>: especialidade de interesse e meta diária de estudo que você seleciona.</li>
    <li><strong>Métricas de uso e convites do próprio app</strong> (telemetria e funil local): eventos de navegação, contadores agregados por dia/coorte e contadores locais de convites da assinatura (incluindo o controle da amostra única de 30 minutos de vidas ilimitadas), usados apenas dentro do dispositivo para o funcionamento do app. Nesta versão nada disso <strong>é enviado</strong> a nenhum servidor.</li>
    <li><strong>Estado dos lembretes de estudo</strong>: preferências e histórico de agendamento das notificações locais.</li>
  </ul>
  <p><strong>Backup do sistema.</strong> Se o backup do iCloud (iPhone) ou do Google (Android) estiver ativo no seu aparelho, uma cópia desses dados pode entrar no backup da <strong>sua</strong> conta, sob as regras da Apple ou do Google, e voltar quando você restaura um aparelho a partir dele. Nós não temos acesso a esse backup.</p>
  <p><strong>Backup no iCloud (opcional, só no iPhone).</strong> Em Ajustes, você pode ligar o <strong>Backup no iCloud</strong>. Ele é opcional e vem desligado. Enquanto estiver ligado, o app guarda uma cópia do seu progresso de estudo no <strong>banco de dados privado da sua própria conta iCloud</strong>, pelo serviço CloudKit da Apple, para que você possa recuperá-lo. Você pode desligar quando quiser, e o progresso continua no aparelho. A Apple guarda essa cópia sob as regras dela. <strong>Nós não conseguimos ler nem acessar esses dados</strong>, e nenhuma cópia vai para servidor nosso.</p>
  <p>Você pode apagar todos esses dados a qualquer momento (ver seção 8).</p>

  <h3>3.2. Notificações locais</h3>
  <p>Com a sua permissão, o app pode agendar <strong>lembretes de estudo</strong> que aparecem no seu dispositivo. Esses lembretes são <strong>locais</strong>: são programados e disparados pelo próprio aparelho. O app <strong>não registra um token de push</strong> nem envia notificações a partir de um servidor, portanto nenhum identificador de notificação é transmitido para nós.</p>

  <h3>3.3. O que o app NÃO coleta</h3>
  <p>Na configuração distribuída nas lojas, o Radiant <strong>não coleta</strong>: nome, e-mail, telefone, localização, lista de contatos, identificadores de publicidade, dados de pagamento, nem qualquer dado clínico ou de paciente. O app <strong>não exibe anúncios</strong>, <strong>não usa rastreadores de marketing</strong> e <strong>não vende dados</strong>.</p>
  <p>Também não recolhemos dados pessoais de forma indireta junto de terceiros, não criamos perfis de utilizadores (<em>profiling</em>) nem tomamos decisões exclusivamente automatizadas com efeitos jurídicos ou significativamente semelhantes. O único dado pessoal que recebemos diretamente ocorre quando você nos envia voluntariamente um e-mail de suporte ou privacidade para <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a>.</p>

  <h2>4. Quando algum dado pode sair do dispositivo (terceiros)</h2>
  <p>Há cinco situações em que dados técnicos ou de plataforma podem ser processados por terceiros. Na versão atual, a entrega de atualizações (4.1) é ativa, a liga do Game Center (4.3) é opcional e depende da sua entrada no serviço da Apple, o relatório de falhas (4.2) está desligado, a distribuição/assinatura (4.4) ocorre diretamente nas lojas e o backup no iCloud (4.5) só existe se você ligar.</p>
  <h3>4.1. Atualizações do aplicativo (Expo Updates) — ativo</h3>
  <p>Para entregar correções e melhorias sem exigir uma nova instalação, o app verifica atualizações de software nos servidores da <strong>Expo</strong> (<code>u.expo.dev</code>). Nessa verificação, a Expo pode receber <strong>metadados técnicos</strong> do dispositivo (como versão do app, plataforma e endereço IP da conexão), o mínimo necessário para entregar a atualização correta. Nenhum dado de estudo é enviado nesse processo.</p>
  <h3>4.2. Relatórios de falha (Sentry) — apenas quando habilitado</h3>
  <p>Para diagnosticar travamentos e melhorar a estabilidade, o app pode usar o serviço <strong>Sentry</strong>. Quando esse recurso está habilitado, em caso de erro são enviados <strong>dados de diagnóstico</strong> — como tipo de erro, pilha de execução, versão do app e ambiente — junto de um <strong>identificador gerado pelo aplicativo</strong> para agrupar ocorrências. Esse envio é configurado com <code>sendDefaultPii</code> <strong>desligado</strong>, ou seja, <strong>sem o seu e-mail</strong> e sem dados pessoais adicionais que a biblioteca coletaria por padrão. Na build de lançamento atual, o relatório de falhas <strong>não está ativo</strong>.</p>
  <h3>4.3. Liga da semana (Game Center da Apple) — opcional</h3>
  <p>Se você entrar no Game Center da Apple, o Radiant envia à Apple o total de XP que você ganhou na semana, para montar a liga. A Apple mostra aos outros participantes só o seu apelido do Game Center, a sua posição e o seu XP. O Radiant não recebe seu nome, e-mail ou identificador da Apple, e não guarda esses dados em servidor próprio. Entrar no Game Center é opcional e não muda nada no seu estudo. O tratamento desses dados segue os termos e a política de privacidade da Apple. A aba "Amigos" da liga só lê a sua lista de amigos do Game Center se você permitir, e mostra apenas o apelido de cada um.</p>
  <h3>4.4. Lojas de aplicativos</h3>
  <p>O download e a distribuição do app são feitos pela <strong>App Store (Apple)</strong> e pelo <strong>Google Play (Google)</strong>, que tratam dados conforme as suas próprias políticas de privacidade, fora do controle do Radiant. Caso você opte pela assinatura opcional na App Store, o pagamento e a gestão da assinatura são processados diretamente pela <strong>Apple</strong> (StoreKit); nós não recebemos dados de cartão, endereço de cobrança nem o e-mail da sua Conta Apple — o aplicativo lê apenas o estado anónimo de acesso no dispositivo.</p>
  <h3>4.5. Backup no iCloud (CloudKit da Apple) — opcional</h3>
  <p>Só ocorre se você ligar o Backup no iCloud (seção 3.1). O progresso de estudo vai do seu aparelho para a sua conta iCloud, processado pela Apple.</p>

  <h2>5. Conta e sincronização com servidor nosso (não ativas nesta versão)</h2>
  <p>Esta versão do Radiant <strong>não exige nem oferece a criação de conta</strong> e <strong>não envia</strong> o seu progresso a nenhum servidor nosso. O Backup no iCloud (seção 3.1) não é uma conta do Radiant: ele usa a sua conta Apple, e só se você ligar. Existe, no código, a base para um futuro recurso de conta e de sincronização, mas ele está <strong>inativo</strong> na versão distribuída. Caso passe a ser oferecido, esta política será <strong>atualizada antes</strong>, e o app permitirá a <strong>exclusão da conta pelo próprio aplicativo</strong>, conforme exigido pelas lojas.</p>

  <h2>6. Para que usamos os dados e com que base legal</h2>
  <ul>
    <li><strong>Fazer o app funcionar</strong> (progresso, gamificação, lembretes, preferências): execução do serviço que você solicitou ao usar o app (art. 7º da LGPD; no RGPD, execução do serviço solicitado pelo titular, art. 6.º, n.º 1, alínea b)).</li>
    <li><strong>Notificações de estudo</strong> (e recursos opcionais, como Backup no iCloud e Liga da semana no Game Center): com base no seu <strong>consentimento</strong>, dado ao permitir notificações ou ativar o recurso; você pode revogá-lo nas configurações (definições) do sistema ou do aplicativo a qualquer momento (art. 7º, I, da LGPD; no RGPD, art. 6.º, n.º 1, alínea a), e art. 7.º, n.º 3, sem comprometer a licitude do tratamento efetuado antes da revogação).</li>
    <li><strong>E-mails enviados ao suporte ou privacidade (<code>anderson.smelo94@gmail.com</code>)</strong>: como o app funciona sem servidor de contas, o e-mail que você envia voluntariamente para o suporte é o único dado pessoal recebido diretamente por nós. Tratamos o endereço de e-mail e o conteúdo da mensagem exclusivamente para responder ao pedido, prestar apoio técnico e tratar reclamações — com base na execução do serviço solicitado ou diligências a pedido do titular (<strong>art. 6.º, n.º 1, alínea b), do RGPD</strong>; art. 7º, V, da LGPD) e no <strong>interesse legítimo</strong> em responder e dar suporte aos utilizadores (<strong>art. 6.º, n.º 1, alínea f), do RGPD</strong>; art. 7º, IX, da LGPD) — ou, quando aplicável, para cumprimento de obrigação jurídica (<strong>art. 6.º, n.º 1, alínea c), do RGPD</strong>; art. 7º, II, da LGPD).</li>
    <li><strong>Diagnóstico de estabilidade</strong> (quando o relatório de falhas estiver ativo): legítimo interesse em manter o app funcionando e seguro, tratando o mínimo de dados técnicos necessários (art. 7º, IX, da LGPD; no RGPD, interesse legítimo, art. 6.º, n.º 1, alínea f)).</li>
  </ul>

  <h2>7. Compartilhamento</h2>
  <p>Nós <strong>não vendemos e não compartilhamos</strong> seus dados para fins de marketing. O único compartilhamento possível é o processamento técnico pelos terceiros da seção 4 (Expo, a Apple pelo Game Center se você entrar nele, a Apple pelo iCloud se você ligar o backup e, quando ativo, Sentry), estritamente para operar e manter o app.</p>

  <h2>8. Retenção e como apagar seus dados</h2>
  <p>Os dados locais (seção 3.1) permanecem no dispositivo <strong>enquanto o app estiver instalado</strong>. Você pode apagá-los a qualquer momento:</p>
  <ul>
    <li><strong>Desinstalando o aplicativo</strong>; ou</li>
    <li><strong>Limpando os dados do app</strong> nas configurações do sistema (Android).</li>
  </ul>
  <p>Se o backup do sistema estiver ativo, uma cópia pode continuar no backup da sua conta Apple ou Google até ele ser substituído ou apagado. No Android, o sistema pode devolvê-la quando você reinstala o app; para zerar sem essa restauração, limpe os dados do app em vez de desinstalar.</p>
  <p>Se você ligou o Backup no iCloud, desligá-lo em Ajustes não apaga a cópia. Para apagá-la, abra os Ajustes (Definições) do iPhone, toque no seu nome, em iCloud, em gerenciar o armazenamento, e remova os dados do Radiant.</p>
  <p><strong>E-mails enviados ao suporte.</strong> Caso você escreva para <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a>, conservamos a mensagem apenas pelo tempo razoavelmente necessário para responder ao pedido, resolver problemas técnicos ou cumprir obrigações legais. Você pode solicitar o apagamento (eliminação) dos seus e-mails a qualquer momento.</p>
  <p>Dados de diagnóstico de falha (quando o recurso estiver ativo) são retidos pela Sentry conforme a configuração de retenção do serviço e depois descartados.</p>

  <h2>9. Seus direitos (LGPD e RGPD)</h2>
  <h3>9.1. Brasil (LGPD)</h3>
  <p>Como titular, você tem direito a confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação e informação sobre compartilhamento. Como a maior parte dos dados fica <strong>no seu dispositivo</strong>, você exerce acesso e eliminação diretamente no aparelho (seção 8). Para os demais pedidos ou para os dados tratados por terceiros, escreva para <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a> e responderemos no prazo legal.</p>

  <h3>9.2. Portugal e União Europeia (RGPD e Lei n.º 58/2019)</h3>
  <p>Para utilizadores em Portugal e no Espaço Económico Europeu, nos termos dos <strong>arts. 15.º a 22.º e do art. 7.º, n.º 3, do RGPD</strong> e da <strong>Lei n.º 58/2019</strong>, o titular dos dados tem os seguintes direitos relativamente a quaisquer dados pessoais que tratemos (na prática, sobretudo e-mails de suporte enviados voluntariamente, uma vez que os dados de estudo permanecem no seu dispositivo):</p>
  <ul>
    <li><strong>Acesso</strong>: confirmar se tratamos dados pessoais que lhe digam respeito e obter acesso a eles;</li>
    <li><strong>Retificação</strong>: pedir a correção de dados pessoais inexatos ou incompletos;</li>
    <li><strong>Apagamento</strong> ("direito a ser esquecido"): pedir a eliminação dos seus dados pessoais, nos casos previstos na lei;</li>
    <li><strong>Limitação do tratamento</strong>: pedir a limitação do tratamento nas situações previstas no art. 18.º do RGPD;</li>
    <li><strong>Portabilidade dos dados</strong>: receber os dados pessoais que forneceu em formato estruturado, de uso corrente e de leitura automática, quando aplicável;</li>
    <li><strong>Oposição</strong>: opor-se ao tratamento baseado em interesse legítimo, nos termos do art. 21.º do RGPD;</li>
    <li><strong>Retirar o consentimento</strong>: revogar a qualquer momento o consentimento dado (por exemplo, para notificações locais ou recursos opcionais), sem comprometer a licitude do tratamento efetuado com base no consentimento previamente dado;</li>
    <li><strong>Não sujeição a decisões exclusivamente automatizadas</strong>, incluindo a definição de perfis (que o Radiant não realiza).</li>
  </ul>
  <p>Para os dados guardados no aparelho ou no Backup no iCloud, o controlo e o apagamento são feitos diretamente no dispositivo ou nas definições do iPhone (seção 8). Para exercer qualquer direito junto do responsável pelo tratamento ou apresentar uma reclamação direta, escreva para <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a>. Responderemos dentro dos prazos legais (em regra, no prazo de um mês a contar da receção do pedido, nos termos do art. 12.º, n.º 3, do RGPD).</p>
  <p><strong>Direito de apresentar reclamação à CNPD (Portugal).</strong> Nos termos do <strong>art. 77.º do RGPD</strong> e da <strong>Lei n.º 58/2019</strong>, se residir em Portugal e considerar que o tratamento dos seus dados pessoais viola o RGPD ou não ficar satisfeito com a nossa resposta, tem o direito de apresentar reclamação junto da autoridade de controlo competente em Portugal:</p>
  <ul>
    <li><strong>Comissão Nacional de Proteção de Dados (CNPD)</strong></li>
    <li><strong>Endereço postal (morada):</strong> Av. D. Carlos I, 134, 1.º, 1200-651 Lisboa, Portugal</li>
    <li><strong>Site oficial:</strong> <a href="https://www.cnpd.pt/">https://www.cnpd.pt/</a></li>
    <li><strong>Participações / reclamações online:</strong> <a href="https://www.cnpd.pt/cidadaos/participacoes/">https://www.cnpd.pt/cidadaos/participacoes/</a></li>
  </ul>
  <p>Utilizadores residentes noutros Estados-Membros da União Europeia ou do Espaço Económico Europeu podem igualmente apresentar reclamação junto da respetiva autoridade nacional de proteção de dados.</p>

  <h2>10. Crianças e adolescentes</h2>
  <p>O Radiant é voltado a <strong>estudantes e profissionais de radiologia</strong> e não é direcionado a crianças. Não coletamos intencionalmente dados de menores. Se você acredita que um menor forneceu dados pessoais, entre em contato para que sejam removidos.</p>
  <p><strong>Idade de consentimento digital em Portugal (RGPD e Lei n.º 58/2019).</strong> O aplicativo tem classificação etária <strong>13+</strong> na App Store. Em Portugal, nos termos do <strong>art. 8.º do RGPD</strong> e do <strong>art. 16.º da Lei n.º 58/2019</strong>, a idade mínima para o consentimento digital na oferta direta de serviços da sociedade da informação é de <strong>13 anos</strong>; abaixo dos 13 anos, qualquer tratamento baseado em consentimento exige autorização dos representantes legais (titulares das responsabilidades parentais). Noutros Estados-Membros da União Europeia, essa idade mínima pode ir até 16 anos. Se um pai, mãe ou representante legal acreditar que um menor abaixo da idade aplicável enviou dados pessoais (por exemplo, por e-mail de suporte), contacte <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a> para que sejam apagados sem demora.</p>
  <p><strong>Faixa etária declarada da Apple (quando a lei local exigir).</strong> Nas regiões em que a legislação local e o iOS 26.2 ou superior ativem o pedido de faixa etária declarada da Apple (<em>Declared Age Range</em>), o aplicativo solicita à Apple apenas a faixa etária através da tela do próprio sistema. Essa informação fica somente em memória durante a sessão atual: não recebemos data de nascimento, não gravamos a faixa no aparelho e não a enviamos a nenhum servidor.</p>

  <h2>11. Segurança</h2>
  <p>Os dados locais ficam protegidos pelo isolamento (sandbox) do sistema operacional do dispositivo. Na configuração atual, como não há transmissão de dados pessoais, a superfície de exposição em trânsito é mínima. Quando houver transmissão técnica (seção 4), ela ocorre por canais criptografados (HTTPS).</p>

  <h2>12. Transferência internacional</h2>
  <p>Os terceiros da seção 4 (Expo, a Apple pelo Game Center quando você entra nele, a Apple pelo iCloud se você ligar o backup e, quando ativo, Sentry) podem processar os metadados técnicos em servidores <strong>fora do Brasil</strong> (por exemplo, nos Estados Unidos). Nesses casos, o tratamento se limita ao necessário para operar o app e segue as salvaguardas aplicáveis.</p>
  <p><strong>Transferências a partir de Portugal e do Espaço Económico Europeu (RGPD, Capítulo V).</strong> O responsável pelo tratamento (<strong>Anderson Melo</strong>) reside no <strong>Brasil</strong> (país fora do Espaço Económico Europeu), e os prestadores de infraestrutura indicados na seção 4 (Apple, Expo e, quando habilitado, Sentry) podem operar servidores fora do EEE, nomeadamente nos <strong>Estados Unidos</strong>. Assim, eventuais e-mails enviados voluntariamente ao suporte ou metadados técnicos de ligação podem ser tratados fora de Portugal e do EEE. As transferências para o Brasil enquadram-se na <strong>decisão de adequação adotada pela Comissão Europeia para o Brasil</strong> em 26 de janeiro de 2026 (ao abrigo do art. 45.º do RGPD, que reconhece um nível adequado de proteção para dados sujeitos à LGPD) e, no caso de e-mails de suporte enviados diretamente pelo titular, limitam-se ao estritamente necessário para responder ao pedido efetuado pelo próprio (art. 49.º, n.º 1, alínea b), do RGPD). Quanto aos serviços de plataforma e infraestrutura de terceiros (Apple — App Store, iCloud/CloudKit, Game Center; Expo Updates; e Sentry, quando ativo), os respetivos fornecedores aplicam os mecanismos de transferência internacional previstos nas suas próprias políticas de privacidade e termos (como decisões de adequação aplicáveis ou cláusulas contratuais-tipo aprovadas pela Comissão Europeia).</p>

  <h2>13. Alterações nesta política</h2>
  <p>Podemos atualizar esta política para refletir mudanças no app ou na legislação. Mudanças relevantes serão sinalizadas pela data de "Última atualização" no topo e, quando o tratamento passar a incluir novas categorias de dados, a atualização será publicada <strong>antes</strong> de a mudança entrar em vigor.</p>

  <h2>14. Contato</h2>
  <p>Dúvidas, solicitações de direitos ou reclamações sobre privacidade: <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a> (Anderson Melo, controlador nos termos da LGPD e responsável pelo tratamento nos termos do RGPD).</p>

  <hr>
  <p class="disclaimer">O Radiant é um aplicativo educacional e não substitui avaliação, diagnóstico ou orientação médica profissional. Este aviso é informativo e não integra o tratamento de dados descrito acima.</p>
  <footer>© Radiant — Anderson Melo. Política de privacidade.</footer>
</main>
</body>
</html>
```

---

## Arquivo 2 — Página de Suporte, em `/radiant/suporte`

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index,follow">
<title>Suporte — Radiant</title>
<style>
  :root { --ink:#1a1a2e; --muted:#555; --accent:#2155FF; --line:#e6e8ef; --bg:#ffffff; }
  * { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; }
  body {
    margin: 0; background: var(--bg); color: var(--ink);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.65; font-size: 17px;
  }
  .wrap { max-width: 720px; margin: 0 auto; padding: 48px 24px 80px; }
  header { border-bottom: 1px solid var(--line); padding-bottom: 24px; margin-bottom: 32px; }
  h1 { font-size: 1.9rem; line-height: 1.2; margin: 0 0 8px; letter-spacing: -0.01em; }
  h2 { font-size: 1.25rem; margin: 40px 0 12px; letter-spacing: -0.01em; }
  h3 { font-size: 1.02rem; margin: 22px 0 4px; }
  .meta { color: var(--muted); font-size: 0.95rem; margin: 4px 0; }
  .meta strong { color: var(--ink); }
  a { color: var(--accent); text-decoration: none; }
  a:hover { text-decoration: underline; }
  .contact {
    display: inline-block; background: var(--accent); color: #fff !important;
    padding: 12px 22px; border-radius: 12px; font-weight: 600; margin: 8px 0 4px;
  }
  .contact:hover { text-decoration: none; opacity: 0.92; }
  .faq h3 { color: var(--ink); }
  .faq p { margin: 4px 0 16px; color: var(--muted); }
  ul { padding-left: 22px; }
  li { margin: 6px 0; }
  hr { border: none; border-top: 1px solid var(--line); margin: 40px 0; }
  .disclaimer { color: var(--muted); font-size: 0.95rem; font-style: italic; }
  footer { margin-top: 48px; color: var(--muted); font-size: 0.9rem; }
  @media (prefers-color-scheme: dark) {
    :root { --ink:#eef0f6; --muted:#a7abbd; --line:#2a2d3a; --bg:#0f1017; }
  }
</style>
</head>
<body>
<main class="wrap">
  <header>
    <h1>Suporte — Radiant</h1>
    <p class="meta"><strong>Aplicativo:</strong> Radiant — aplicativo educacional de radiologia</p>
    <p class="meta"><strong>Última atualização:</strong> 21 de dezembro de 2026</p>
    <p class="meta"><strong>Responsável:</strong> Anderson Melo</p>
  </header>

  <h2>Como falar com a gente</h2>
  <p>Dúvidas, problemas técnicos, assinatura, privacidade, acessibilidade ou avisos de direitos autorais:</p>
  <p><a class="contact" href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a></p>
  <p class="meta">Respondemos o mais rápido possível. Ao relatar um problema, ajuda informar o <strong>modelo do aparelho</strong>, a <strong>versão do sistema</strong> (iOS/Android) e a <strong>versão do app</strong>, além de descrever <strong>o que você fez</strong> e <strong>o que aconteceu</strong>. Por favor, <strong>não</strong> envie exames pessoais ou dados identificáveis de pacientes por e-mail.</p>

  <h2>Perguntas frequentes</h2>
  <div class="faq">
    <h3>Preciso criar uma conta para usar?</h3>
    <p>Não. O Radiant é <strong>local-first</strong>: funciona sem cadastro e sem login. É só abrir e estudar.</p>

    <h3>Funciona sem internet?</h3>
    <p>Sim. Todas as 40 unidades (253 lições), quizzes, revisões espaçadas e avaliações funcionam <strong>offline</strong>. A internet só é necessária para verificar atualizações do app, usar o <strong>Backup no iCloud</strong> (opcional, no iPhone), gerenciar a assinatura na App Store ou participar da <strong>Liga da semana</strong> (opcional, via Game Center no iPhone).</p>

    <h3>Onde fica o meu progresso?</h3>
    <p>No <strong>seu aparelho</strong>, sem envio para servidores nossos. No <strong>iPhone</strong>, você pode ligar o <strong>Backup no iCloud</strong> em <strong>Ajustes → Backup no iCloud</strong> (ele é opcional e começa desligado): enquanto estiver ligado, o app guarda uma cópia do seu progresso no <strong>banco de dados privado da sua própria conta iCloud</strong> (CloudKit da Apple), ao qual não temos acesso nem leitura. Separadamente, se o backup geral do aparelho (iCloud no iPhone ou Google no Android) estiver ativo, o sistema pode incluir os dados locais sob as regras da Apple ou do Google. Veja a <a href="https://saudediagnostica.com/radiant/privacidade/">Política de Privacidade</a>.</p>

    <h3>Troquei de celular. Meu progresso vem junto?</h3>
    <p>No <strong>iPhone</strong>, ligue o <strong>Backup no iCloud</strong> em <strong>Ajustes</strong> no aparelho antigo e abra o Radiant no aparelho novo usando a mesma <strong>Conta Apple</strong>. Você também pode configurar o iPhone novo a partir de um backup do antigo (iCloud ou computador). No <strong>Android</strong>, restaure a partir do backup do Google. Sem backup, o app começa do zero, porque não há conta nem sincronização em servidor nosso.</p>

    <h3>Como reinicio ou apago meu progresso?</h3>
    <p>No <strong>iPhone</strong>, apague o app e instale de novo para começar do zero. Se você ligou o <strong>Backup no iCloud</strong> no app, desligar a opção em Ajustes interrompe novos backups, mas <strong>não apaga</strong> a cópia já salva no iCloud — para removê-la, abra <strong>Ajustes do iPhone → [Seu Nome] → iCloud → Gerenciar armazenamento</strong> e apague os dados do Radiant. No <strong>Android</strong>, vá em Configurações → Apps → Radiant → Armazenamento → <strong>Limpar armazenamento</strong> (os nomes variam um pouco entre fabricantes). Só desinstalar pode não bastar no Android: com o backup do Google ativo, o sistema pode devolver o progresso quando você reinstala.</p>

    <h3>O que está incluído no Radiant Ilimitado (iPhone)?</h3>
    <p>Todas as 40 unidades, lições, revisões e avaliações são gratuitas (com <strong>5 vidas</strong> que se recuperam — 1 vida a cada 30 minutos — e errar na revisão nunca gasta vida). O <strong>Radiant Ilimitado</strong> é uma assinatura opcional (Mensal ou Anual, pela App Store) que libera <strong>vidas ilimitadas</strong> e <strong>3 decorações exclusivas de perfil</strong> (Moldura Ouro, Selo Cometa e Cartão Dourado).</p>

    <h3>A amostra de 30 minutos cobra automaticamente?</h3>
    <p>Não. A <strong>amostra única de 30 minutos</strong> de vidas ilimitadas não pede dados de pagamento e nunca se converte automaticamente em assinatura paga.</p>

    <h3>Como gerencio ou cancelo a assinatura?</h3>
    <p>Você pode gerenciar ou cancelar a qualquer momento dentro do app em <strong>Perfil → Ajustes → Radiant Ilimitado → Gerenciar assinatura</strong>, ou diretamente em <strong>Ajustes do iOS → [Seu Nome] → Assinaturas</strong>. Cancele até 24 horas antes da data de renovação para evitar a cobrança do próximo período.</p>

    <h3>Como restauro uma compra em outro iPhone?</h3>
    <p>Confira se está na mesma <strong>Conta Apple</strong>, abra a tela da assinatura no Radiant e toque em <strong>Restaurar compras</strong>.</p>

    <h3>Como peço reembolso?</h3>
    <p>Toda cobrança, cancelamento e pedido de reembolso ou direito de arrependimento são tratados diretamente pela Apple na App Store. Acesse <a href="https://reportaproblem.apple.com">https://reportaproblem.apple.com</a> com a sua Conta Apple para solicitar reembolso. Nada nesta página limita os direitos legais do consumidor aplicáveis no seu país.</p>

    <h3>Não estou recebendo os lembretes de estudo.</h3>
    <p>Os lembretes são <strong>notificações locais</strong> agendadas no próprio aparelho (em <strong>Ajustes → Lembrete</strong>) e dependem da permissão do sistema. Verifique em <strong>Ajustes → Notificações → Radiant</strong> se as notificações estão autorizadas.</p>

    <h3>Como funciona a Liga da semana (iPhone)?</h3>
    <p>A <strong>Liga da semana</strong> usa o <strong>Game Center da Apple</strong> para mostrar a pontuação semanal de XP (acessível na aba <strong>Perfil</strong>). A participação é totalmente opcional; você pode entrar ou sair do Game Center quando quiser em <strong>Ajustes do iOS → Game Center</strong>.</p>

    <h3>Acessibilidade, créditos e licenças</h3>
    <p>O Radiant é projetado com suporte a VoiceOver, texto ampliado, Reduzir movimento e alvos de toque acessíveis; se encontrar alguma barreira, escreva para <a href="mailto:anderson.smelo94@gmail.com">anderson.smelo94@gmail.com</a> com <strong>"Acessibilidade"</strong> no assunto. Os créditos das imagens e as licenças de código aberto e fontes (incluindo a <strong>SIL Open Font License 1.1</strong> da fonte Sora) ficam em <strong>Ajustes → Créditos das imagens</strong> e <strong>Ajustes → Licenças de código aberto e fontes</strong>.</p>

    <h3>O conteúdo do Radiant vale como orientação médica?</h3>
    <p>Não. O Radiant é estritamente <strong>educacional</strong>. Veja o aviso abaixo.</p>
  </div>

  <h2>Privacidade e termos</h2>
  <ul>
    <li><strong>Política de Privacidade:</strong> <a href="https://saudediagnostica.com/radiant/privacidade/">https://saudediagnostica.com/radiant/privacidade/</a></li>
    <li><strong>Termos de Uso:</strong> <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">https://www.apple.com/legal/internet-services/itunes/dev/stdeula/</a> (Contrato Padrão da Apple — Standard EULA)</li>
  </ul>

  <hr>
  <p class="disclaimer">O Radiant é um aplicativo educacional de radiologia. O conteúdo tem finalidade de estudo e <strong>não substitui</strong> formação, julgamento clínico ou orientação médica profissional.</p>
  <footer>© Radiant — Anderson Melo. Página de suporte.</footer>
</main>
</body>
</html>
```
