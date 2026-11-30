import type { Mentoria, ProgressoModulo, RegistroDiario } from '../types';
import { diasAFrente, diasAtras } from '../lib/datas';

export function seedDiario(): RegistroDiario[] {
  return [
    {
      id: 'e1',
      autorId: 'c1',
      data: diasAtras(5),
      texto: 'Aprendi que pedestre só anda nas faixas amarelas e que "quase acidente" também deve ser comunicado. Vou sempre fazer contato visual com o operador antes de cruzar uma via.',
      trilhaId: 't-integracao',
      moduloId: 'm-int-2',
      tags: ['segurança'],
      compartilhado: true,
    },
    {
      id: 'e2',
      autorId: 'c1',
      data: diasAtras(4),
      texto: 'O Roberto me mostrou no pátio que a etiqueta de avaria precisa aparecer na foto junto com o número do contêiner, senão a foto não vale como prova. Isso não estava em nenhum manual!',
      tags: ['avaria', 'vistoria'],
      compartilhado: true,
      sugeridoDoc: true,
    },
    {
      id: 'e3',
      autorId: 'c1',
      data: diasAtras(2),
      texto: 'Entendi a relação entre Comercial e Operação: o free time negociado pelo Comercial afeta diretamente a ocupação do pátio.',
      trilhaId: 't-integracao',
      moduloId: 'm-int-1',
      tags: ['free time'],
      compartilhado: false,
    },
    {
      id: 'e4',
      autorId: 'c2',
      data: diasAtras(11),
      texto: 'Na negociação, perguntar sobre a sazonalidade do cliente antes de falar de preço muda tudo. Vou usar o roteiro do Marcos nas próximas ligações.',
      trilhaId: 't-comercial',
      moduloId: 'm-com-1',
      tags: ['negociação'],
      compartilhado: true,
    },
    {
      id: 'e5',
      autorId: 'c2',
      data: diasAtras(8),
      texto: 'Toda cotação precisa sair pelo Salesforce, senão o Financeiro não reconhece no faturamento. Já ia mandar por e-mail!',
      tags: ['cotação', 'salesforce'],
      compartilhado: false,
    },
    {
      id: 'e6',
      autorId: 'c3',
      data: diasAtras(18),
      texto: 'Pergunta-chave para investigar problemas: "em qual sistema o dado nasceu?". Resolvi um chamado de faturamento descobrindo que o erro estava no cadastro do TOS.',
      trilhaId: 't-ti',
      moduloId: 'm-ti-1',
      tags: ['tos', 'sap', 'suporte'],
      compartilhado: true,
    },
    {
      id: 'e7',
      autorId: 'c3',
      data: diasAtras(14),
      texto: 'Coletor parado no gate é P1 porque impede a entrada de caminhões. Prioridade é sobre impacto na operação, não sobre quem pediu.',
      trilhaId: 't-ti',
      moduloId: 'm-ti-2',
      tags: ['chamado', 'prioridade'],
      compartilhado: false,
    },
    {
      id: 'e8',
      autorId: 'c3',
      data: diasAtras(6),
      texto: 'A Patrícia me explicou o fluxo de integração EDI com armadores. Vou montar um checklist para usar no próximo cliente.',
      tags: ['edi', 'integração'],
      compartilhado: false,
    },
  ];
}

export function seedMentorias(): Mentoria[] {
  return [
    {
      id: 'mt1',
      solicitanteId: 'c1',
      especialistaId: 'c4',
      tema: 'Vistoria de contêineres no gate',
      mensagem: 'Roberto, posso acompanhar você na vistoria do turno da manhã para aprender a classificar avarias?',
      horario: diasAtras(4),
      status: 'aceita',
      criadaEm: diasAtras(5),
      respostaEspecialista: 'Claro! Me encontre no gate 2 às 7h.',
    },
    {
      id: 'mt2',
      solicitanteId: 'c2',
      especialistaId: 'c6',
      tema: 'Preparação para a primeira negociação',
      mensagem: 'Tenho uma reunião com um importador na semana que vem e gostaria de ensaiar a apresentação com você.',
      horario: diasAFrente(2, 14),
      status: 'pendente',
      criadaEm: diasAtras(1),
    },
    {
      id: 'mt3',
      solicitanteId: 'c3',
      especialistaId: 'c7',
      tema: 'Integração EDI com armadores',
      mensagem: 'Queria entender o passo a passo da integração EDI na prática.',
      horario: diasAtras(6),
      status: 'aceita',
      criadaEm: diasAtras(8),
      respostaEspecialista: 'Vamos fazer na sala de TI, levo o ambiente de homologação.',
    },
    {
      id: 'mt4',
      solicitanteId: 'c1',
      especialistaId: 'c5',
      tema: 'DI x DUIMP',
      mensagem: 'Fernanda, você teria 30 minutos para me explicar o novo processo da DUIMP?',
      horario: diasAFrente(3, 10),
      status: 'pendente',
      criadaEm: diasAtras(1, 2),
    },
  ];
}

export function seedProgresso(): ProgressoModulo[] {
  const p = (usuarioId: string, trilhaId: string, moduloId: string, dias: number, acertos = 3): ProgressoModulo => ({
    usuarioId,
    trilhaId,
    moduloId,
    concluidoEm: diasAtras(dias),
    acertos,
  });
  return [
    // Ana (c1) — início da jornada
    p('c1', 't-integracao', 'm-int-1', 5),
    p('c1', 't-integracao', 'm-int-2', 5, 2),
    // Lucas (c2) — concluiu a Integração
    p('c2', 't-integracao', 'm-int-1', 12),
    p('c2', 't-integracao', 'm-int-2', 12),
    p('c2', 't-integracao', 'm-int-3', 11, 2),
    p('c2', 't-integracao', 'm-int-4', 11),
    p('c2', 't-comercial', 'm-com-1', 10),
    // Juliana (c3) — mais adiantada
    p('c3', 't-integracao', 'm-int-1', 20),
    p('c3', 't-integracao', 'm-int-2', 20),
    p('c3', 't-integracao', 'm-int-3', 19),
    p('c3', 't-integracao', 'm-int-4', 19),
    p('c3', 't-ti', 'm-ti-1', 18),
    p('c3', 't-ti', 'm-ti-2', 14, 2),
    p('c3', 't-ti', 'm-ti-3', 9),
  ];
}

export function seedChecklistFeito(): Record<string, string[]> {
  return {
    c1: ['k1', 'k2', 'k6'],
    c2: ['k1', 'k2', 'k3', 'k5', 'k6', 'k8'],
    c3: ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k8'],
  };
}
