import type { Documento } from '../types';
import { diasAtras } from '../lib/datas';

export function seedDocumentos(): Documento[] {
  return [
    {
      id: 'd1',
      titulo: 'Procedimento de recebimento de contêiner',
      categoria: 'Operações',
      tags: ['contêiner', 'recebimento', 'gate', 'vistoria'],
      autorId: 'c4',
      criadoEm: diasAtras(410),
      atualizadoEm: diasAtras(9),
      versao: 3,
      conteudo: `## Objetivo
Padronizar a entrada de contêineres cheios e vazios pelo **gate rodoviário**, garantindo a rastreabilidade desde o primeiro minuto no terminal.

## Etapas
1. Confirme o **agendamento** do caminhão no TOS (janela de 1 hora).
2. Confira o número do contêiner (4 letras + 7 números) e o **lacre** com o documento de transporte.
3. Faça a vistoria externa: amassados, furos, corrosão, portas e etiquetas de carga perigosa.
4. Registre fotos de qualquer avaria antes de liberar a cancela.
5. Imprima o ticket de posição e oriente o motorista até a quadra indicada.

## Pontos de atenção
- Divergência de lacre: **não libere a entrada** sem registro fotográfico e assinatura do motorista.
- Reefers devem ser conectados à energia em até **30 minutos**.
- Cargas IMO só entram com a ficha de emergência em mãos.

> Dúvidas? Fale com a coordenação de pátio pelo ramal 2210.`,
      historico: [
        { versao: 1, titulo: 'Recebimento de contêiner', conteudo: 'Versão inicial do procedimento, baseada no manual do antigo gate manual.', autorId: 'c4', data: diasAtras(410), nota: 'Criação do documento' },
        { versao: 2, titulo: 'Procedimento de recebimento de contêiner', conteudo: 'Inclusão da etapa de agendamento no TOS.', autorId: 'c4', data: diasAtras(120), nota: 'Inclusão do agendamento obrigatório' },
      ],
      votosUteis: ['c1', 'c2', 'c3', 'c10'],
      votosNaoUteis: [],
    },
    {
      id: 'd2',
      titulo: 'Política de reembolso de despesas',
      categoria: 'Financeiro',
      tags: ['reembolso', 'despesas', 'viagem'],
      autorId: 'c8',
      criadoEm: diasAtras(300),
      atualizadoEm: diasAtras(40),
      versao: 2,
      conteudo: `## Quem pode solicitar
Todos os colaboradores que tiverem despesas **a serviço da Maré**: viagens, deslocamentos fora do terminal, refeições com clientes e cursos aprovados.

## Prazos
- A solicitação deve ser feita em até **30 dias** após a despesa.
- O pagamento ocorre no **dia 15** do mês seguinte à aprovação.

## Como solicitar
1. Acesse o módulo *Despesas* no SAP.
2. Anexe a **nota fiscal** (cupom fiscal não é aceito para valores acima de R$ 100).
3. Informe o centro de custo e o motivo.
4. Aguarde a aprovação do gestor imediato.

## Limites
| Item | Limite |
|---|---|
| Refeição | R$ 80 por pessoa |
| Hospedagem | R$ 350 por diária |
| Quilometragem | R$ 1,10 por km |`,
      historico: [
        { versao: 1, titulo: 'Política de reembolso', conteudo: 'Prazo de solicitação: 60 dias.', autorId: 'c8', data: diasAtras(300), nota: 'Criação do documento' },
      ],
      votosUteis: ['c2', 'c3'],
      votosNaoUteis: ['c1'],
    },
    {
      id: 'd3',
      titulo: 'Como abrir chamado de TI',
      categoria: 'TI',
      tags: ['chamado', 'suporte', 'prioridade'],
      autorId: 'c7',
      criadoEm: diasAtras(220),
      atualizadoEm: diasAtras(15),
      versao: 2,
      conteudo: `## Canais
- **Portal de chamados**: canal padrão para qualquer solicitação.
- **Ramal 4000**: somente para urgências (P1 e P2), 24h.

## Prioridades
- **P1** – Operação parada (ex.: gate sem coletor, TOS fora do ar). Atendimento em 15 min.
- **P2** – Operação degradada. Atendimento em 1 h.
- **P3** – Usuário impactado. Atendimento em 8 h úteis.
- **P4** – Dúvida ou melhoria. Atendimento em 3 dias úteis.

## Boas práticas
1. Informe o **sistema**, a **tela** e a **mensagem de erro**.
2. Anexe um *print* sempre que possível.
3. Diga quantas pessoas estão impactadas.`,
      historico: [
        { versao: 1, titulo: 'Como abrir chamado de TI', conteudo: 'Canal único por e-mail suporte@mare.com.br.', autorId: 'c7', data: diasAtras(220), nota: 'Criação do documento' },
      ],
      votosUteis: ['c1', 'c2', 'c3', 'c4', 'c9'],
      votosNaoUteis: [],
    },
    {
      id: 'd4',
      titulo: 'Checklist de segurança no pátio',
      categoria: 'Segurança e Qualidade',
      tags: ['segurança', 'epi', 'pátio'],
      autorId: 'c9',
      criadoEm: diasAtras(500),
      atualizadoEm: diasAtras(60),
      versao: 1,
      conteudo: `## Antes de entrar na área operacional
- [x] Capacete com jugular
- [x] Colete refletivo classe 2
- [x] Botina com biqueira
- [x] Rádio no canal da quadra

## Regras de circulação
1. Circule **apenas** pelas faixas amarelas.
2. Nunca passe sob carga suspensa.
3. Faça contato visual com o operador antes de cruzar.
4. Veículos leves: máximo de **20 km/h**.

## Em caso de incidente
Comunique a Segurança do Trabalho pelo **ramal 190** em até 2 horas, inclusive *quase acidentes*.`,
      historico: [],
      votosUteis: ['c1', 'c2', 'c3'],
      votosNaoUteis: [],
    },
    {
      id: 'd5',
      titulo: 'Guia de despacho aduaneiro de importação',
      categoria: 'Operações',
      tags: ['despacho aduaneiro', 'importação', 'siscomex', 'canal de parametrização'],
      autorId: 'c5',
      criadoEm: diasAtras(180),
      atualizadoEm: diasAtras(30),
      versao: 1,
      conteudo: `## Visão geral
O despacho de importação começa com o registro da **DI** ou **DUIMP** no Siscomex pelo importador ou despachante.

## Canais de parametrização
- **Verde**: liberação automática.
- **Amarelo**: conferência documental.
- **Vermelho**: conferência documental e física.
- **Cinza**: análise de valor aduaneiro (suspeita de fraude).

## Papel do terminal
1. Disponibilizar o contêiner para vistoria em até **24 h** após a solicitação.
2. Registrar a presença de carga no Siscomex.
3. Liberar a saída somente após o **desembaraço** e o pagamento da armazenagem.`,
      historico: [],
      votosUteis: ['c1'],
      votosNaoUteis: [],
    },
    {
      id: 'd6',
      titulo: 'Como emitir uma cotação de frete e armazenagem',
      categoria: 'Comercial',
      tags: ['cotação', 'precificação', 'salesforce', 'negociação'],
      autorId: 'c6',
      criadoEm: diasAtras(150),
      atualizadoEm: diasAtras(20),
      versao: 1,
      conteudo: `## Passo a passo
1. No Salesforce, abra a **Oportunidade** do cliente.
2. Clique em *Nova cotação* e escolha o modelo padrão.
3. Informe tipo de contêiner, volume mensal e serviços adicionais.
4. Aplique o desconto (até **10%** sem aprovação).
5. Gere o PDF e envie pelo próprio Salesforce.

## Validade
Cotações valem **15 dias**. Após esse prazo, gere uma nova versão.

## Dica do especialista
Antes de falar de preço, pergunte sobre a **sazonalidade** do cliente. Um free time maior costuma fechar mais negócios do que desconto.`,
      historico: [],
      votosUteis: ['c2'],
      votosNaoUteis: [],
    },
    {
      id: 'd7',
      titulo: 'Acesso e perfis no SAP',
      categoria: 'TI',
      tags: ['sap', 'acesso', 'perfis'],
      autorId: 'c7',
      criadoEm: diasAtras(260),
      atualizadoEm: diasAtras(100),
      versao: 1,
      conteudo: `## Solicitação de acesso
O acesso ao SAP é criado automaticamente a partir do cadastro do RH, com o perfil **básico da área**.

## Perfis adicionais
1. Abra um chamado P4 com o título *"Perfil SAP – <nome do perfil>"*.
2. Informe a justificativa.
3. O gestor imediato aprova pelo próprio portal.

## Regras
- Princípio do **menor privilégio**.
- Revisão de acessos a cada 6 meses.
- Contas inativas por 60 dias são bloqueadas.`,
      historico: [],
      votosUteis: ['c3', 'c8'],
      votosNaoUteis: [],
    },
    {
      id: 'd8',
      titulo: 'Política de férias e banco de horas',
      categoria: 'RH',
      tags: ['férias', 'banco de horas', 'jornada'],
      autorId: 'c9',
      criadoEm: diasAtras(400),
      atualizadoEm: diasAtras(70),
      versao: 1,
      conteudo: `## Férias
- Podem ser divididas em até **3 períodos**, sendo um deles de no mínimo 14 dias.
- Devem ser solicitadas com **45 dias** de antecedência no portal do RH.

## Banco de horas
- Horas extras de turnos operacionais vão para o banco de horas.
- O saldo deve ser compensado em até **6 meses**.
- Consulte seu saldo no portal do RH, menu *Minha jornada*.`,
      historico: [],
      votosUteis: ['c1', 'c2'],
      votosNaoUteis: [],
    },
    {
      id: 'd9',
      titulo: 'Agendamento de janela de entrega no gate',
      categoria: 'Operações',
      tags: ['agendamento', 'gate', 'transportadora'],
      autorId: 'c4',
      criadoEm: diasAtras(90),
      atualizadoEm: diasAtras(25),
      versao: 1,
      conteudo: `## Por que agendar
O agendamento distribui a chegada de caminhões ao longo do dia e reduz filas na portaria.

## Como funciona
1. A transportadora agenda pelo **portal do cliente**, informando placa, motorista e contêiner.
2. Cada janela tem **1 hora** de duração.
3. Atrasos de até 30 minutos são tolerados.

## Sem agendamento
Caminhões sem agendamento entram em uma **fila de encaixe**, atendida apenas quando houver janela livre.`,
      historico: [],
      votosUteis: ['c1'],
      votosNaoUteis: [],
    },
    {
      id: 'd10',
      titulo: 'Fluxo de aprovação de contas a pagar',
      categoria: 'Financeiro',
      tags: ['contas a pagar', 'aprovação', 'sap'],
      autorId: 'c8',
      criadoEm: diasAtras(200),
      atualizadoEm: diasAtras(50),
      versao: 1,
      conteudo: `## Alçadas de aprovação
| Valor | Aprovador |
|---|---|
| Até R$ 5 mil | Gestor da área |
| Até R$ 50 mil | Gerente |
| Acima de R$ 50 mil | Diretoria |

## Etapas
1. Lançamento da nota fiscal no SAP pelo solicitante.
2. Conferência pelo Financeiro (pedido × nota × recebimento).
3. Aprovação conforme a alçada.
4. Pagamento às **terças e quintas**.`,
      historico: [],
      votosUteis: ['c10'],
      votosNaoUteis: ['c2'],
    },
    {
      id: 'd11',
      titulo: 'Como consultar o status de um contêiner no TOS',
      categoria: 'TI',
      tags: ['tos', 'contêiner', 'rastreamento'],
      autorId: 'c7',
      criadoEm: diasAtras(18),
      atualizadoEm: diasAtras(18),
      versao: 1,
      origemPerguntaId: 'p3',
      conteudo: `> Documento criado a partir de uma discussão do Fórum de Dúvidas.

## Passo a passo
1. No TOS, abra o menu **Consultas › Unidade**.
2. Digite o número do contêiner (sem espaços ou traço).
3. A aba *Histórico* mostra todos os movimentos: gate, pátio, cais.
4. A aba *Retenções* mostra bloqueios aduaneiros ou financeiros.

## Status mais comuns
- **YARD** – no pátio, disponível.
- **HOLD** – com bloqueio (ver aba Retenções).
- **LOADED** – embarcado no navio.`,
      historico: [],
      votosUteis: ['c1', 'c3', 'c2'],
      votosNaoUteis: [],
    },
    {
      id: 'd12',
      titulo: 'Como tratar avaria em contêiner',
      categoria: 'Segurança e Qualidade',
      tags: ['vistoria', 'avaria', 'contêiner'],
      autorId: 'c4',
      criadoEm: diasAtras(4),
      atualizadoEm: diasAtras(4),
      versao: 1,
      origemPerguntaId: 'p7',
      conteudo: `> Documento criado a partir de uma discussão do Fórum de Dúvidas.

## Na chegada
1. **Fotografe** a avaria com o número do contêiner visível.
2. Registre no TOS: tipo (amassado, furo, corrosão, porta) e gravidade.
3. Avarias **graves**: colha a assinatura do motorista no termo de avaria.

## No pátio
Se a avaria for encontrada depois da entrada, abra uma **ocorrência** e avise a coordenação de pátio — a responsabilidade passa a ser do terminal.`,
      historico: [],
      votosUteis: ['c1'],
      votosNaoUteis: [],
    },
  ];
}
