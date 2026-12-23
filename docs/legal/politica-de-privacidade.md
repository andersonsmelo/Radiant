# Política de Privacidade do Radiant

> **Versão para publicação.** Este texto foi redigido a partir do comportamento
> real do aplicativo (o que o código efetivamente coleta e transmite) e está
> pronto para ser hospedado na URL abaixo. **Este documento não constitui
> parecer jurídico** e não substitui revisão por advogado licenciado no Brasil
> ou em Portugal — o conteúdo reflete fielmente o tratamento de dados atual.

**Última atualização:** 2026-12-23
**Aplicativo:** Radiant — aplicativo educacional de radiologia (disponibilizado na App Store em Portugal sob o nome RadTech Daily)
**Controlador dos dados (LGPD) / Responsável pelo tratamento (RGPD):** Anderson Melo (pessoa física, desenvolvedor individual residente no Brasil)
**Contato para privacidade e reclamações:** anderson.smelo94@gmail.com
**Endereço público desta política:** https://saudediagnostica.com/radiant/privacidade/

---

## 1. Resumo em uma frase

O Radiant é um aplicativo **local-first**: ele funciona sem conta e, na
configuração distribuída nas lojas, **os seus dados de estudo ficam no seu
dispositivo** (e, se você ligar o Backup no iCloud ou se o backup do sistema
estiver ativo, na sua própria conta Apple ou Google) e não são enviados para nós nem vendidos a terceiros.

## 2. Quem somos

O Radiant é um app educacional para estudo de radiologia. O responsável pelo
tratamento de dados (controlador, nos termos da Lei Geral de Proteção de Dados —
LGPD, Lei nº 13.709/2018) é **Anderson Melo**, que pode ser contatado pelo e-mail
**anderson.smelo94@gmail.com** para qualquer assunto de privacidade.

**Aplicação em Portugal e na União Europeia (RGPD).** Esta política aplica-se
também aos utilizadores em **Portugal** e nos demais países da União Europeia e
do Espaço Económico Europeu (onde o aplicativo pode ser apresentado na App Store
sob o nome **RadTech Daily**). Para efeitos do **Regulamento Geral sobre a
Proteção de Dados — RGPD** (Regulamento (UE) 2016/679) e da **Lei n.º 58/2019**,
de 8 de agosto (que assegura a execução do RGPD em Portugal), o **responsável
pelo tratamento** é **Anderson Melo** (pessoa física, desenvolvedor individual
residente no Brasil), contactável pelo endereço de e-mail
**anderson.smelo94@gmail.com** para quaisquer questões de privacidade, exercício
de direitos ou reclamações.

## 3. O que o app trata e onde isso fica

### 3.1. Dados que ficam no seu dispositivo

O app guarda as informações abaixo **localmente**, no armazenamento privado do
próprio aplicativo (sandbox do sistema operacional). Elas **não são transmitidas
para nós**:

- **Progresso de aprendizado**: unidades, lições, quizzes, revisões, checkpoints
  e caderno de erros ao longo da trilha de tecnologia em radiologia e
  especialidades de imagem (40 unidades).
- **Gamificação**: XP, sequência de dias (streak), "vidas", conquistas e
  decorações do perfil.
- **Preferências de onboarding**: especialidade de interesse e meta diária de
  estudo que você seleciona.
- **Métricas de uso e convites do próprio app** (telemetria e funil local):
  eventos de navegação, contadores agregados por dia/coorte e contadores locais
  de convites da assinatura (incluindo o controle da amostra única de 30 minutos
  de vidas ilimitadas), usados apenas dentro do dispositivo para o funcionamento
  do app. Nesta versão nada disso **é enviado** a nenhum servidor.
- **Estado dos lembretes de estudo**: preferências e histórico de agendamento
  das notificações locais.

**Backup do sistema.** Se o backup do iCloud (iPhone) ou do Google (Android)
estiver ativo no seu aparelho, uma cópia desses dados pode entrar no backup da
**sua** conta, sob as regras da Apple ou do Google, e voltar quando você
restaura um aparelho a partir dele. Nós não temos acesso a esse backup.

**Backup no iCloud (opcional, só no iPhone).** Em Ajustes, você pode ligar o
**Backup no iCloud**. Ele é opcional e vem desligado. Enquanto estiver ligado, o
app guarda uma cópia do seu progresso de estudo no **banco de dados privado da
sua própria conta iCloud**, pelo serviço CloudKit da Apple, para que você possa
recuperá-lo. Você pode desligar quando quiser, e o progresso continua no
aparelho. A Apple guarda essa cópia sob as regras dela. **Nós não conseguimos ler
nem acessar esses dados**, e nenhuma cópia vai para servidor nosso.

Você pode apagar todos esses dados a qualquer momento (ver seção 8).

### 3.2. Notificações locais

Com a sua permissão, o app pode agendar **lembretes de estudo** que aparecem no
seu dispositivo. Esses lembretes são **locais**: são programados e disparados
pelo próprio aparelho. O app **não registra um token de push** nem envia
notificações a partir de um servidor, portanto nenhum identificador de
notificação é transmitido para nós.

### 3.3. O que o app NÃO coleta

Na configuração distribuída nas lojas, o Radiant **não coleta**: nome, e-mail,
telefone, localização, lista de contatos, identificadores de publicidade, dados
de pagamento, nem qualquer dado clínico ou de paciente. O app **não exibe
anúncios**, **não usa rastreadores de marketing** e **não vende dados**.

Também não recolhemos dados pessoais de forma indireta junto de terceiros, não
criamos perfis de utilizadores (*profiling*) nem tomamos decisões exclusivamente
automatizadas com efeitos jurídicos ou significativamente semelhantes. O único
dado pessoal que recebemos diretamente ocorre quando você nos envia
voluntariamente um e-mail de suporte ou privacidade para
**anderson.smelo94@gmail.com**.

## 4. Quando algum dado pode sair do dispositivo (terceiros)

Há cinco situações em que dados técnicos ou de plataforma podem ser processados
por terceiros. Na versão atual, a entrega de atualizações (4.1) é ativa, a liga
do Game Center (4.3) é opcional e depende da sua entrada no serviço da Apple, o
relatório de falhas (4.2) está desligado, a distribuição/assinatura (4.4)
ocorre diretamente nas lojas e o backup no iCloud (4.5) só existe se você ligar.

### 4.1. Atualizações do aplicativo (Expo Updates) — ativo

Para entregar correções e melhorias sem exigir uma nova instalação, o app
verifica atualizações de software nos servidores da **Expo** (`u.expo.dev`).
Nessa verificação, a Expo pode receber **metadados técnicos** do dispositivo
(como versão do app, plataforma e endereço IP da conexão), o mínimo necessário
para entregar a atualização correta. Nenhum dado de estudo é enviado nesse
processo.

### 4.2. Relatórios de falha (Sentry) — apenas quando habilitado

Para diagnosticar travamentos e melhorar a estabilidade, o app pode usar o
serviço **Sentry**. Quando esse recurso está habilitado, em caso de erro são
enviados **dados de diagnóstico** — como tipo de erro, pilha de execução, versão
do app e ambiente — junto de um **identificador gerado pelo aplicativo** para
agrupar ocorrências. Esse envio é configurado com `sendDefaultPii` **desligado**,
ou seja, **sem o seu e-mail** e sem dados pessoais adicionais que a biblioteca
coletaria por padrão.

Na build de lançamento atual, o relatório de falhas **não está ativo**. Se e
quando for ativado (por exemplo, durante o beta, para monitorar estabilidade),
esta política já o cobre; a data de "Última atualização" será revista caso o
tratamento mude de forma relevante.

### 4.3. Liga da semana (Game Center da Apple) — opcional

Se você entrar no Game Center da Apple, o Radiant envia à Apple o total de XP
que você ganhou na semana, para montar a liga. A Apple mostra aos outros
participantes só o seu apelido do Game Center, a sua posição e o seu XP. O
Radiant não recebe seu nome, e-mail ou identificador da Apple, e não guarda
esses dados em servidor próprio. Entrar no Game Center é opcional e não muda
nada no seu estudo. O tratamento desses dados segue os termos e a política de
privacidade da Apple. A aba "Amigos" da liga só lê a sua lista de amigos do
Game Center se você permitir, e mostra apenas o apelido de cada um.

### 4.4. Lojas de aplicativos

O download e a distribuição do app são feitos pela **App Store (Apple)** e pelo
**Google Play (Google)**, que tratam dados conforme as suas próprias políticas de
privacidade, fora do controle do Radiant. Caso você opte pela assinatura opcional
na App Store, o pagamento e a gestão da assinatura são processados diretamente
pela **Apple** (StoreKit); nós não recebemos dados de cartão, endereço de
cobrança nem o e-mail da sua Conta Apple — o aplicativo lê apenas o estado
anónimo de acesso no dispositivo.

### 4.5. Backup no iCloud (CloudKit da Apple) — opcional

Só ocorre se você ligar o Backup no iCloud (seção 3.1). O progresso de estudo vai
do seu aparelho para a sua conta iCloud, processado pela Apple.

## 5. Conta e sincronização com servidor nosso (não ativas nesta versão)

Esta versão do Radiant **não exige nem oferece a criação de conta** e **não
envia** o seu progresso a nenhum servidor nosso. O Backup no iCloud (seção 3.1)
não é uma conta do Radiant: ele usa a sua conta Apple, e só se você ligar.
Existe, no código, a base para um futuro recurso de conta (e-mail e senha) e de
sincronização, mas ele está **inativo** na versão distribuída.

Caso esse recurso passe a ser oferecido no futuro, esta política será
**atualizada antes** para descrever o tratamento de e-mail, senha e progresso
sincronizado, e o app passará a permitir a **exclusão da conta pelo próprio
aplicativo**, conforme exigido pelas lojas.

## 6. Para que usamos os dados e com que base legal

- **Fazer o app funcionar** (progresso, gamificação, lembretes, preferências):
  execução do serviço que você solicitou ao usar o app (art. 7º da LGPD; no
  RGPD, execução do serviço solicitado pelo titular, art. 6.º, n.º 1, alínea b)).
- **Notificações de estudo** (e recursos opcionais, como Backup no iCloud e Liga
  da semana no Game Center): com base no seu **consentimento**, dado ao permitir
  notificações ou ativar o recurso; você pode revogá-lo nas configurações
  (definições) do sistema ou do aplicativo a qualquer momento (art. 7º, I, da
  LGPD; no RGPD, art. 6.º, n.º 1, alínea a), e art. 7.º, n.º 3, sem comprometer
  a licitude do tratamento efetuado antes da revogação).
- **E-mails enviados ao suporte ou privacidade (`anderson.smelo94@gmail.com`)**:
  como o app funciona sem servidor de contas, o e-mail que você envia
  voluntariamente para o suporte é o único dado pessoal recebido diretamente por
  nós. Tratamos o endereço de e-mail e o conteúdo da mensagem exclusivamente
  para responder ao pedido, prestar apoio técnico e tratar reclamações — com
  base na execução do serviço solicitado ou diligências a pedido do titular
  (**art. 6.º, n.º 1, alínea b), do RGPD**; art. 7º, V, da LGPD) e no
  **interesse legítimo** em responder e dar suporte aos utilizadores (**art. 6.º,
  n.º 1, alínea f), do RGPD**; art. 7º, IX, da LGPD) — ou, quando aplicável,
  para cumprimento de obrigação jurídica (**art. 6.º, n.º 1, alínea c), do
  RGPD**; art. 7º, II, da LGPD).
- **Diagnóstico de estabilidade** (quando o relatório de falhas estiver ativo):
  legítimo interesse em manter o app funcionando e seguro, tratando o mínimo de
  dados técnicos necessários (art. 7º, IX, da LGPD; no RGPD, interesse legítimo,
  art. 6.º, n.º 1, alínea f)).

## 7. Compartilhamento

Nós **não vendemos e não compartilhamos** seus dados para fins de marketing. O
único compartilhamento possível é o processamento técnico pelos terceiros da
seção 4 (Expo, a Apple pelo Game Center se você entrar nele, a Apple pelo iCloud se você ligar o backup e, quando ativo, Sentry), estritamente para operar e manter o app.

## 8. Retenção e como apagar seus dados

Os dados locais (seção 3.1) permanecem no dispositivo **enquanto o app estiver
instalado**. Você pode apagá-los a qualquer momento:

- **Desinstalando o aplicativo**; ou
- **Limpando os dados do app** nas configurações do sistema (Android).

Se o backup do sistema estiver ativo, uma cópia pode continuar no backup da sua
conta Apple ou Google até ele ser substituído ou apagado. No Android, o sistema
pode devolvê-la quando você reinstala o app; para zerar sem essa restauração,
limpe os dados do app em vez de desinstalar.

Se você ligou o Backup no iCloud, desligá-lo em Ajustes não apaga a cópia. Para
apagá-la, abra os Ajustes (Definições) do iPhone, toque no seu nome, em iCloud,
em gerenciar o armazenamento, e remova os dados do Radiant.

**E-mails enviados ao suporte.** Caso você escreva para
**anderson.smelo94@gmail.com**, conservamos a mensagem apenas pelo tempo
razoavelmente necessário para responder ao pedido, resolver problemas técnicos
ou cumprir obrigações legais. Você pode solicitar o apagamento (eliminação) dos
seus e-mails a qualquer momento.

Dados de diagnóstico de falha (quando o recurso estiver ativo) são retidos pela
Sentry conforme a configuração de retenção do serviço e depois descartados.

## 9. Seus direitos (LGPD e RGPD)

### 9.1. Brasil (LGPD)

Como titular, você tem direito a confirmação de tratamento, acesso, correção,
anonimização, portabilidade, eliminação e informação sobre compartilhamento.
Como a maior parte dos dados fica **no seu dispositivo**, você exerce
acesso e eliminação diretamente no aparelho (seção 8). Para os demais pedidos ou
para os dados tratados por terceiros, escreva para **anderson.smelo94@gmail.com**
e responderemos no prazo legal.

### 9.2. Portugal e União Europeia (RGPD e Lei n.º 58/2019)

Para utilizadores em Portugal e no Espaço Económico Europeu, nos termos dos
**arts. 15.º a 22.º e do art. 7.º, n.º 3, do RGPD** e da **Lei n.º 58/2019**, o
titular dos dados tem os seguintes direitos relativamente a quaisquer dados
pessoais que tratemos (na prática, sobretudo e-mails de suporte enviados
voluntariamente, uma vez que os dados de estudo permanecem no seu dispositivo):

- **Acesso**: confirmar se tratamos dados pessoais que lhe digam respeito e
  obter acesso a eles;
- **Retificação**: pedir a correção de dados pessoais inexatos ou incompletos;
- **Apagamento** ("direito a ser esquecido"): pedir a eliminação dos seus dados
  pessoais, nos casos previstos na lei;
- **Limitação do tratamento**: pedir a limitação do tratamento nas situações
  previstas no art. 18.º do RGPD;
- **Portabilidade dos dados**: receber os dados pessoais que forneceu em formato
  estruturado, de uso corrente e de leitura automática, quando aplicável;
- **Oposição**: opor-se ao tratamento baseado em interesse legítimo, nos termos
  do art. 21.º do RGPD;
- **Retirar o consentimento**: revogar a qualquer momento o consentimento dado
  (por exemplo, para notificações locais ou recursos opcionais), sem comprometer
  a licitude do tratamento efetuado com base no consentimento previamente dado;
- **Não sujeição a decisões exclusivamente automatizadas**, incluindo a
  definição de perfis (que o Radiant não realiza).

Para os dados guardados no aparelho ou no Backup no iCloud, o controlo e o
apagamento são feitos diretamente no dispositivo ou nas definições do iPhone
(seção 8). Para exercer qualquer direito junto do responsável pelo tratamento ou
apresentar uma reclamação direta, escreva para **anderson.smelo94@gmail.com**.
Responderemos dentro dos prazos legais (em regra, no prazo de um mês a contar da
receção do pedido, nos termos do art. 12.º, n.º 3, do RGPD).

**Direito de apresentar reclamação à CNPD (Portugal).** Nos termos do
**art. 77.º do RGPD** e da **Lei n.º 58/2019**, se residir em Portugal e
considerar que o tratamento dos seus dados pessoais viola o RGPD ou não ficar
satisfeito com a nossa resposta, tem o direito de apresentar reclamação junto da
autoridade de controlo competente em Portugal:

- **Comissão Nacional de Proteção de Dados (CNPD)**
- **Endereço postal (morada):** Av. D. Carlos I, 134, 1.º, 1200-651 Lisboa, Portugal
- **Site oficial:** https://www.cnpd.pt/
- **Participações / reclamações online:** https://www.cnpd.pt/cidadaos/participacoes/

Utilizadores residentes noutros Estados-Membros da União Europeia ou do Espaço
Económico Europeu podem igualmente apresentar reclamação junto da respetiva
autoridade nacional de proteção de dados.

## 10. Crianças e adolescentes

O Radiant é voltado a **estudantes e profissionais de radiologia** e não é
direcionado a crianças. Não coletamos intencionalmente dados de menores. Se você
acredita que um menor forneceu dados pessoais, entre em contato para que sejam
removidos.

**Idade de consentimento digital em Portugal (RGPD e Lei n.º 58/2019).** O
aplicativo tem classificação etária **13+** na App Store. Em Portugal, nos
termos do **art. 8.º do RGPD** e do **art. 16.º da Lei n.º 58/2019**, a idade
mínima para o consentimento digital na oferta direta de serviços da sociedade da
informação é de **13 anos**; abaixo dos 13 anos, qualquer tratamento baseado em
consentimento exige autorização dos representantes legais (titulares das
responsabilidades parentais). Noutros Estados-Membros da União Europeia, essa
idade mínima pode ir até 16 anos. Se um pai, mãe ou representante legal
acreditar que um menor abaixo da idade aplicável enviou dados pessoais (por
exemplo, por e-mail de suporte), contacte **anderson.smelo94@gmail.com** para
que sejam apagados sem demora.

**Faixa etária declarada da Apple (quando a lei local exigir).** Nas regiões em
que a legislação local e o iOS 26.2 ou superior ativem o pedido de faixa etária
declarada da Apple (*Declared Age Range*), o aplicativo solicita à Apple apenas
a faixa etária através da tela do próprio sistema. Essa informação fica somente
em memória durante a sessão atual: não recebemos data de nascimento, não
gravamos a faixa no aparelho e não a enviamos a nenhum servidor.

## 11. Segurança

Os dados locais ficam protegidos pelo isolamento (sandbox) do sistema operacional
do dispositivo. Na configuração atual, como não há transmissão de dados pessoais,
a superfície de exposição em trânsito é mínima. Quando houver transmissão técnica
(seção 4), ela ocorre por canais criptografados (HTTPS).

## 12. Transferência internacional

Os terceiros da seção 4 (Expo, a Apple pelo Game Center quando você entra nele, a Apple pelo iCloud se você ligar o backup e, quando ativo, Sentry) podem processar os
metadados técnicos em servidores **fora do Brasil** (por exemplo, nos Estados
Unidos). Nesses casos, o tratamento se limita ao necessário para operar o app e
segue as salvaguardas aplicáveis.

**Transferências a partir de Portugal e do Espaço Económico Europeu (RGPD,
Capítulo V).** O responsável pelo tratamento (**Anderson Melo**) reside no
**Brasil** (país fora do Espaço Económico Europeu), e os prestadores de
infraestrutura indicados na seção 4 (Apple, Expo e, quando habilitado, Sentry)
podem operar servidores fora do EEE, nomeadamente nos **Estados Unidos**. Assim,
eventuais e-mails enviados voluntariamente ao suporte ou metadados técnicos de
ligação podem ser tratados fora de Portugal e do EEE. As transferências para o
Brasil enquadram-se na **decisão de adequação adotada pela Comissão Europeia
para o Brasil** em 26 de janeiro de 2026 (ao abrigo do art. 45.º do RGPD, que
reconhece um nível adequado de proteção para dados sujeitos à LGPD) e, no caso
de e-mails de suporte enviados diretamente pelo titular, limitam-se ao
estritamente necessário para responder ao pedido efetuado pelo próprio
(art. 49.º, n.º 1, alínea b), do RGPD). Quanto aos serviços de plataforma e
infraestrutura de terceiros (Apple — App Store, iCloud/CloudKit, Game Center;
Expo Updates; e Sentry, quando ativo), os respetivos fornecedores aplicam os
mecanismos de transferência internacional previstos nas suas próprias políticas de
privacidade e termos (como decisões de adequação aplicáveis ou cláusulas
contratuais-tipo aprovadas pela Comissão Europeia).

## 13. Alterações nesta política

Podemos atualizar esta política para refletir mudanças no app ou na legislação.
Mudanças relevantes serão sinalizadas pela data de "Última atualização" no topo e,
quando o tratamento passar a incluir novas categorias de dados (por exemplo, ao
ativar conta e sincronização), a atualização será publicada **antes** de a
mudança entrar em vigor.

## 14. Contato

Dúvidas, solicitações de direitos ou reclamações sobre privacidade:
**anderson.smelo94@gmail.com** (Anderson Melo, controlador nos termos da LGPD e
responsável pelo tratamento nos termos do RGPD).

---

*O Radiant é um aplicativo educacional e não substitui avaliação, diagnóstico ou
orientação médica profissional. Este aviso é informativo e não integra o
tratamento de dados descrito acima.*
