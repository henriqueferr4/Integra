import type { Trilha } from '../types';

export const TRILHAS: Trilha[] = [
  {
    id: 't-integracao',
    titulo: 'Integração Maré',
    descricao: 'Trilha obrigatória para todos os novos colaboradores: história, valores, segurança e como as áreas se conectam.',
    area: 'Todas',
    modulos: [
      {
        id: 'm-int-1',
        titulo: 'Boas-vindas à Maré',
        duracaoMin: 10,
        conteudo: [
          'A Maré Logística S.A. nasceu em 1998 como uma pequena operadora de armazém alfandegado e hoje é responsável por um terminal de contêineres com três berços de atracação, cerca de 300 colaboradores e mais de 400 mil TEUs movimentados por ano.',
          'Nossa missão é "fazer a carga do cliente chegar ao destino com segurança, previsibilidade e transparência". Para isso, trabalhamos com três valores que você vai ouvir muito por aqui: segurança em primeiro lugar, o cliente no centro e conhecimento compartilhado.',
          'O último valor é a razão de existir do Integra. Muito do que sabemos está na cabeça de pessoas experientes. Quando você pergunta, registra o que aprendeu ou transforma uma resposta em documento, ajuda a empresa a não perder esse conhecimento.',
        ],
        quiz: [
          { pergunta: 'Quantos berços de atracação o terminal da Maré possui?', opcoes: ['Um', 'Dois', 'Três', 'Cinco'], correta: 2 },
          { pergunta: 'Qual destes NÃO é um dos três valores da Maré?', opcoes: ['Segurança em primeiro lugar', 'Lucro acima de tudo', 'O cliente no centro', 'Conhecimento compartilhado'], correta: 1 },
          { pergunta: 'Por que o valor "conhecimento compartilhado" é importante?', opcoes: ['Porque reduz a dependência de poucas pessoas experientes', 'Porque substitui o treinamento presencial', 'Porque é exigido pela Receita Federal', 'Porque diminui o número de e-mails'], correta: 0 },
        ],
      },
      {
        id: 'm-int-2',
        titulo: 'Segurança no terminal',
        duracaoMin: 15,
        conteudo: [
          'O terminal é um ambiente de alto risco: empilhadeiras de grande porte (reach stackers), carretas, guindastes de cais (portêineres) e contêineres de até 30 toneladas circulam o tempo todo. Por isso, ninguém entra na área operacional sem capacete, colete refletivo e botina de segurança.',
          'Pedestres só podem circular pelas faixas demarcadas em amarelo. Nunca passe por baixo de uma carga suspensa e sempre faça contato visual com o operador antes de cruzar uma via. A velocidade máxima de veículos leves no pátio é de 20 km/h.',
          'Qualquer incidente, mesmo sem vítimas, deve ser comunicado à Segurança do Trabalho em até 2 horas pelo ramal 190. Relatar "quase acidentes" é uma forma de gestão do conhecimento: cada relato vira aprendizado para evitar o próximo.',
        ],
        quiz: [
          { pergunta: 'Qual é a velocidade máxima de veículos leves no pátio?', opcoes: ['10 km/h', '20 km/h', '40 km/h', '60 km/h'], correta: 1 },
          { pergunta: 'Em quanto tempo um incidente deve ser comunicado?', opcoes: ['Em até 2 horas', 'No fim do turno', 'Em até 48 horas', 'Só se houver vítimas'], correta: 0 },
          { pergunta: 'Por onde os pedestres podem circular?', opcoes: ['Por qualquer via, se estiverem de colete', 'Somente pelas faixas amarelas demarcadas', 'Entre as pilhas de contêineres', 'Pelo cais, perto dos portêineres'], correta: 1 },
        ],
      },
      {
        id: 'm-int-3',
        titulo: 'Como as áreas se conectam',
        duracaoMin: 12,
        conteudo: [
          'O Comercial negocia contratos com armadores, importadores e exportadores. Esses contratos definem tarifas, prazos de armazenagem livre (free time) e níveis de serviço que a Operação precisa cumprir.',
          'A Operação recebe, armazena, movimenta e entrega os contêineres. Ela depende da TI, que mantém o TOS (Terminal Operating System), o SAP e as integrações EDI com os clientes, e do Financeiro, que fatura cada serviço prestado.',
          'O RH cuida das pessoas: recrutamento, treinamento, segurança do trabalho e, agora, do programa de gestão do conhecimento. Entender essa cadeia ajuda você a saber a quem recorrer quando surgir uma dúvida.',
        ],
        quiz: [
          { pergunta: 'Qual área define o "free time" de armazenagem com o cliente?', opcoes: ['TI', 'Comercial', 'RH', 'Operação'], correta: 1 },
          { pergunta: 'O que é o TOS?', opcoes: ['Um tipo de contêiner refrigerado', 'O sistema que gerencia as operações do terminal', 'Uma taxa portuária', 'O sindicato dos portuários'], correta: 1 },
          { pergunta: 'Quem fatura os serviços prestados pela Operação?', opcoes: ['Comercial', 'Financeiro', 'TI', 'O próprio armador'], correta: 1 },
        ],
      },
      {
        id: 'm-int-4',
        titulo: 'Aprender e compartilhar no Integra',
        duracaoMin: 8,
        conteudo: [
          'O Integra organiza o conhecimento da Maré segundo o modelo SECI: você aprende conversando com especialistas (Socialização), registra o que entendeu (Externalização), consulta e combina documentos (Combinação) e coloca tudo em prática nas trilhas (Internalização).',
          'Use o Fórum sempre que tiver dúvida. As melhores respostas são transformadas em documentos oficiais pelos especialistas — sua pergunta pode virar o manual do próximo colega.',
          'No Diário de Aprendizado, escreva com suas palavras o que aprendeu e como vai aplicar. Escrever ajuda a fixar o conteúdo e, se você compartilhar o registro, ajuda toda a equipe.',
        ],
        quiz: [
          { pergunta: 'No modelo SECI, conversar com um especialista corresponde a qual etapa?', opcoes: ['Socialização', 'Externalização', 'Combinação', 'Internalização'], correta: 0 },
          { pergunta: 'O que pode acontecer com uma boa resposta no Fórum?', opcoes: ['Ela é apagada após 30 dias', 'Ela pode virar um documento oficial', 'Ela é enviada ao cliente', 'Nada, ela fica só no fórum'], correta: 1 },
          { pergunta: 'Para que serve o Diário de Aprendizado?', opcoes: ['Registrar ponto', 'Registrar com suas palavras o que aprendeu', 'Enviar reclamações ao RH', 'Agendar férias'], correta: 1 },
        ],
      },
    ],
  },
  {
    id: 't-operacoes',
    titulo: 'Operações Portuárias',
    descricao: 'Do gate ao navio: recebimento, armazenagem, vistoria e embarque de contêineres no terminal.',
    area: 'Operações',
    modulos: [
      {
        id: 'm-op-1',
        titulo: 'O ciclo do contêiner no terminal',
        duracaoMin: 15,
        conteudo: [
          'Na exportação, o contêiner chega de caminhão pelo gate, é vistoriado, recebe uma posição no pátio e aguarda o navio. Na importação, o caminho é inverso: ele é descarregado pelo portêiner, armazenado e retirado pelo cliente após a liberação aduaneira.',
          'Cada movimento é registrado no TOS. A posição do contêiner no pátio é identificada por quadra, fileira, coluna e altura (por exemplo, B04-12-3). Um registro errado de posição é uma das principais causas de atraso na entrega.',
          'O tempo que o contêiner fica no terminal é chamado de "dwell time". Reduzi-lo é um dos principais indicadores da Operação, pois libera espaço no pátio e aumenta a satisfação do cliente.',
        ],
        quiz: [
          { pergunta: 'Por onde entra o contêiner de exportação no terminal?', opcoes: ['Pelo cais', 'Pelo gate', 'Pela ferrovia, sempre', 'Pelo armazém alfandegado'], correta: 1 },
          { pergunta: 'O que significa "dwell time"?', opcoes: ['Tempo de permanência do contêiner no terminal', 'Tempo de atracação do navio', 'Tempo de almoço do turno', 'Tempo de vistoria'], correta: 0 },
          { pergunta: 'Como é identificada a posição do contêiner no pátio?', opcoes: ['Pelo número do navio', 'Por quadra, fileira, coluna e altura', 'Pela cor do contêiner', 'Pelo nome do cliente'], correta: 1 },
        ],
      },
      {
        id: 'm-op-2',
        titulo: 'Recebimento e vistoria',
        duracaoMin: 18,
        conteudo: [
          'No gate de entrada, o conferente confere o número do contêiner (4 letras + 7 números), o lacre e a documentação. Divergências de lacre devem ser fotografadas e registradas antes da entrada — depois disso, a responsabilidade passa a ser do terminal.',
          'A vistoria verifica amassados, furos, corrosão e portas danificadas. Toda avaria encontrada é registrada no TOS com foto e classificada em leve, moderada ou grave. Avarias graves exigem a assinatura do motorista.',
          'Contêineres refrigerados (reefers) devem ser ligados à tomada em até 30 minutos após a entrada. A temperatura programada é conferida com a informada na reserva (booking).',
        ],
        quiz: [
          { pergunta: 'Qual o formato do número de um contêiner?', opcoes: ['7 letras + 4 números', '4 letras + 7 números', '10 números', '2 letras + 8 números'], correta: 1 },
          { pergunta: 'Quando uma divergência de lacre deve ser registrada?', opcoes: ['Antes da entrada no terminal', 'No embarque', 'Só se o cliente reclamar', 'No fim do mês'], correta: 0 },
          { pergunta: 'Em quanto tempo um reefer deve ser ligado à tomada?', opcoes: ['Em até 30 minutos', 'Em até 4 horas', 'No dia seguinte', 'Não precisa ser ligado'], correta: 0 },
        ],
      },
      {
        id: 'm-op-3',
        titulo: 'Planejamento de pátio e berço',
        duracaoMin: 20,
        conteudo: [
          'O planejamento de pátio decide onde cada contêiner será empilhado. A regra de ouro é: quem sai primeiro fica por cima. Contêineres do mesmo navio e do mesmo porto de destino ficam agrupados para evitar remanejamentos.',
          'O planejamento de berço define qual navio atraca em qual berço e em que horário. Ele considera o tamanho do navio, a quantidade de movimentos previstos e a disponibilidade de portêineres e equipes.',
          'Cada remanejamento desnecessário custa tempo de equipamento e combustível. Por isso, o planejador consulta diariamente o line-up de navios e as previsões de retirada informadas pelos clientes.',
        ],
        quiz: [
          { pergunta: 'Qual é a regra de ouro do empilhamento?', opcoes: ['Os mais pesados ficam por cima', 'Quem sai primeiro fica por cima', 'Os mais novos ficam por baixo', 'Contêineres vazios ficam por baixo'], correta: 1 },
          { pergunta: 'O que o planejamento de berço define?', opcoes: ['A cor dos contêineres', 'Qual navio atraca em qual berço e quando', 'O salário dos operadores', 'A rota do caminhão'], correta: 1 },
          { pergunta: 'Por que evitar remanejamentos?', opcoes: ['Porque custam tempo e combustível', 'Porque são proibidos por lei', 'Porque estragam a carga', 'Porque o TOS não permite'], correta: 0 },
        ],
      },
      {
        id: 'm-op-4',
        titulo: 'Liberação aduaneira',
        duracaoMin: 15,
        conteudo: [
          'Nenhum contêiner de importação sai do terminal sem a liberação da Receita Federal. O importador registra a declaração (DI ou, no novo processo, DUIMP) e a Receita define o canal de parametrização: verde, amarelo, vermelho ou cinza.',
          'No canal verde a liberação é automática. No amarelo há conferência documental; no vermelho, conferência documental e física da carga; no cinza, investigação de possível fraude de valor.',
          'Quando a carga cai em canal vermelho, a Operação precisa posicionar o contêiner na área de inspeção. Avise o cliente com antecedência: atrasos nessa etapa geram custos de armazenagem e demurrage.',
        ],
        quiz: [
          { pergunta: 'Quem libera o contêiner de importação?', opcoes: ['O armador', 'A Receita Federal', 'O próprio terminal', 'A transportadora'], correta: 1 },
          { pergunta: 'O que acontece no canal vermelho?', opcoes: ['Liberação automática', 'Conferência documental e física', 'Somente conferência documental', 'Devolução ao exterior'], correta: 1 },
          { pergunta: 'Qual declaração substitui gradualmente a DI?', opcoes: ['DUIMP', 'NF-e', 'CT-e', 'BL'], correta: 0 },
        ],
      },
    ],
  },
  {
    id: 't-comercial',
    titulo: 'Atendimento Comercial',
    descricao: 'Clientes, cotações, negociação e o relacionamento com armadores, importadores e exportadores.',
    area: 'Comercial',
    modulos: [
      {
        id: 'm-com-1',
        titulo: 'Quem são nossos clientes',
        duracaoMin: 12,
        conteudo: [
          'A Maré atende três grupos de clientes: armadores (donos dos navios), que contratam a movimentação no cais; importadores e exportadores, que contratam armazenagem e serviços; e agentes de carga, que intermediam pequenos embarcadores.',
          'Cada grupo tem necessidades diferentes. O armador quer produtividade no cais (movimentos por hora); o importador quer liberação rápida e custo previsível; o agente de carga quer agilidade nas respostas.',
          'Todo contato com cliente deve ser registrado no CRM Salesforce. Assim, qualquer colega consegue dar continuidade ao atendimento — o histórico do cliente é conhecimento da empresa, não de uma pessoa.',
        ],
        quiz: [
          { pergunta: 'O que o armador mais valoriza?', opcoes: ['Produtividade no cais', 'Brindes', 'Preço do estacionamento', 'Horário do refeitório'], correta: 0 },
          { pergunta: 'Onde os contatos com clientes devem ser registrados?', opcoes: ['No caderno pessoal', 'No CRM Salesforce', 'No WhatsApp', 'Não é necessário registrar'], correta: 1 },
          { pergunta: 'Por que registrar o histórico do cliente?', opcoes: ['Para que qualquer colega dê continuidade ao atendimento', 'Para cobrar multas', 'Para cumprir uma exigência do armador', 'Para gerar relatórios ao governo'], correta: 0 },
        ],
      },
      {
        id: 'm-com-2',
        titulo: 'Cotação e precificação',
        duracaoMin: 18,
        conteudo: [
          'Uma cotação de armazenagem considera o tipo de contêiner (dry, reefer, carga perigosa), o período estimado, os serviços adicionais (pesagem, inspeção, energia para reefer) e o free time negociado.',
          'A tabela pública de preços é o ponto de partida. Descontos de até 10% podem ser concedidos pelo próprio executivo de contas; acima disso, precisam de aprovação do coordenador comercial.',
          'Toda cotação tem validade de 15 dias e deve ser gerada no Salesforce, a partir do modelo padrão. Cotações enviadas fora do sistema não são reconhecidas pelo Financeiro no faturamento.',
        ],
        quiz: [
          { pergunta: 'Até quanto de desconto o executivo pode conceder sozinho?', opcoes: ['5%', '10%', '20%', 'Qualquer valor'], correta: 1 },
          { pergunta: 'Qual a validade padrão de uma cotação?', opcoes: ['7 dias', '15 dias', '30 dias', '90 dias'], correta: 1 },
          { pergunta: 'O que acontece com uma cotação enviada fora do Salesforce?', opcoes: ['Nada, é aceita normalmente', 'Não é reconhecida pelo Financeiro', 'Ganha desconto extra', 'É enviada para a Receita'], correta: 1 },
        ],
      },
      {
        id: 'm-com-3',
        titulo: 'Negociação e pós-venda',
        duracaoMin: 15,
        conteudo: [
          'Uma boa negociação começa entendendo o problema do cliente. Pergunte sobre volume, sazonalidade e prazos antes de falar de preço — muitas vezes um free time maior vale mais para o cliente do que um desconto.',
          'Depois do fechamento, acompanhe as primeiras operações do cliente junto com a Operação. Problemas no início do contrato são a principal causa de cancelamento.',
          'Reclamações devem ser registradas como "caso" no Salesforce em até 24 horas, com a área responsável marcada. O prazo de resposta ao cliente é de 2 dias úteis.',
        ],
        quiz: [
          { pergunta: 'Como deve começar uma boa negociação?', opcoes: ['Oferecendo o maior desconto possível', 'Entendendo o problema do cliente', 'Enviando a tabela de preços', 'Falando com o concorrente'], correta: 1 },
          { pergunta: 'Qual o prazo para responder a uma reclamação?', opcoes: ['2 dias úteis', '1 semana', '1 mês', 'Não há prazo'], correta: 0 },
          { pergunta: 'Qual a principal causa de cancelamento de contratos?', opcoes: ['Problemas no início do contrato', 'Mudança de logotipo', 'Feriados', 'Troca de executivo'], correta: 0 },
        ],
      },
    ],
  },
  {
    id: 't-ti',
    titulo: 'Ferramentas de TI',
    descricao: 'Os sistemas do dia a dia: TOS, SAP, chamados, VPN e segurança da informação.',
    area: 'TI',
    modulos: [
      {
        id: 'm-ti-1',
        titulo: 'Mapa de sistemas da Maré',
        duracaoMin: 10,
        conteudo: [
          'O TOS (Terminal Operating System) controla tudo o que acontece no pátio e no cais. O SAP cuida das finanças, compras e faturamento. O Salesforce é o CRM do Comercial. As integrações EDI trocam mensagens padronizadas (como COARRI e CODECO) com armadores e clientes.',
          'Os sistemas conversam entre si: quando um contêiner sai pelo gate no TOS, uma mensagem gera automaticamente a cobrança no SAP. Por isso, um erro de cadastro em um sistema pode aparecer como problema em outro.',
          'Ao investigar um problema, comece perguntando "em qual sistema o dado nasceu?". Essa pergunta simples economiza horas de suporte.',
        ],
        quiz: [
          { pergunta: 'Qual sistema controla as operações do pátio e do cais?', opcoes: ['SAP', 'TOS', 'Salesforce', 'Excel'], correta: 1 },
          { pergunta: 'Para que servem as mensagens EDI?', opcoes: ['Trocar dados padronizados com clientes e armadores', 'Enviar e-mails de marketing', 'Controlar o ponto dos funcionários', 'Gerar senhas'], correta: 0 },
          { pergunta: 'Qual a primeira pergunta ao investigar um problema?', opcoes: ['Quem é o culpado?', 'Em qual sistema o dado nasceu?', 'Qual é o prazo?', 'Já reiniciou o computador?'], correta: 1 },
        ],
      },
      {
        id: 'm-ti-2',
        titulo: 'Atendimento de chamados',
        duracaoMin: 12,
        conteudo: [
          'Todo pedido de suporte entra pelo portal de chamados (ramal 4000 em caso de urgência). O chamado é classificado em prioridade P1 (operação parada), P2 (operação degradada), P3 (usuário impactado) ou P4 (dúvida ou melhoria).',
          'Chamados P1 têm prazo de primeiro atendimento de 15 minutos, 24 horas por dia. Um coletor de dados parado no gate, por exemplo, é P1, porque impede a entrada de caminhões.',
          'Ao encerrar um chamado, descreva a causa e a solução. Soluções recorrentes viram artigos na Base de Processos — é assim que a TI evita resolver o mesmo problema dez vezes.',
        ],
        quiz: [
          { pergunta: 'Qual a prioridade de um coletor parado no gate?', opcoes: ['P1', 'P2', 'P3', 'P4'], correta: 0 },
          { pergunta: 'Qual o prazo de primeiro atendimento de um P1?', opcoes: ['15 minutos', '4 horas', '1 dia', '1 semana'], correta: 0 },
          { pergunta: 'O que fazer com soluções recorrentes?', opcoes: ['Guardar só para si', 'Transformar em artigos na Base de Processos', 'Ignorar', 'Enviar ao fornecedor'], correta: 1 },
        ],
      },
      {
        id: 'm-ti-3',
        titulo: 'Acessos e VPN',
        duracaoMin: 10,
        conteudo: [
          'Os acessos seguem o princípio do menor privilégio: cada pessoa recebe apenas os perfis necessários para sua função. Pedidos de novos perfis no SAP ou no TOS precisam da aprovação do gestor imediato.',
          'O trabalho remoto usa a VPN corporativa com autenticação em dois fatores (2FA). O aplicativo autenticador deve ser instalado no celular no primeiro dia de acesso.',
          'Nunca compartilhe sua senha, nem com colegas da TI. A TI nunca pede senha por telefone ou e-mail — esse tipo de contato é sempre tentativa de golpe.',
        ],
        quiz: [
          { pergunta: 'O que é o princípio do menor privilégio?', opcoes: ['Cada pessoa recebe só os acessos necessários à função', 'Todos têm acesso a tudo', 'Só gestores têm acesso', 'Acesso é liberado por antiguidade'], correta: 0 },
          { pergunta: 'O que a VPN corporativa exige?', opcoes: ['Autenticação em dois fatores', 'Apenas o crachá', 'Nada', 'Senha compartilhada da equipe'], correta: 0 },
          { pergunta: 'A TI pode pedir sua senha por e-mail?', opcoes: ['Sim, em urgências', 'Nunca', 'Só às sextas', 'Só para gestores'], correta: 1 },
        ],
      },
      {
        id: 'm-ti-4',
        titulo: 'Segurança da informação',
        duracaoMin: 12,
        conteudo: [
          'O setor portuário é alvo frequente de ataques de ransomware, porque uma operação parada gera prejuízo imediato. Por isso, a Maré trata a segurança da informação como parte da segurança operacional.',
          'Desconfie de e-mails com urgência artificial, anexos inesperados ou remetentes parecidos com os de clientes. Na dúvida, use o botão "Reportar phishing" do Outlook.',
          'Dados de clientes (como valores de carga e contratos) são confidenciais e protegidos pela LGPD. Não os envie para e-mails pessoais nem os salve em pendrives.',
        ],
        quiz: [
          { pergunta: 'Por que o setor portuário é alvo de ransomware?', opcoes: ['Porque operação parada gera prejuízo imediato', 'Porque não usa computadores', 'Porque é proibido ter antivírus', 'Porque os navios têm Wi-Fi aberto'], correta: 0 },
          { pergunta: 'O que fazer com um e-mail suspeito?', opcoes: ['Abrir o anexo para verificar', 'Usar o botão "Reportar phishing"', 'Encaminhar para todos', 'Responder pedindo mais informações'], correta: 1 },
          { pergunta: 'Qual lei protege os dados pessoais de clientes?', opcoes: ['CLT', 'LGPD', 'Lei de Licitações', 'Código de Trânsito'], correta: 1 },
        ],
      },
    ],
  },
];
