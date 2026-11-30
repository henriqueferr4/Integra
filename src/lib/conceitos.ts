import type { EtapaSeci } from '../types';

export interface ConceitoModulo {
  funcionalidade: string;
  rota: string;
  etapas: EtapaSeci[];
  conceito: string;
  explicacao: string;
}

/** Relação oficial "Funcionalidade → Conceito de GC" usada nos selos e na página Sobre. */
const BASE = {
  inicio: {
    funcionalidade: 'Início e checklist da 1ª semana',
    rota: '/inicio',
    etapas: ['I'],
    conceito: 'Onboarding estruturado',
    explicacao: 'Um roteiro claro acelera a curva de aprendizado e reduz a dependência de explicações informais repetidas.',
  },
  trilhas: {
    funcionalidade: 'Trilhas de Conhecimento e quiz',
    rota: '/trilhas',
    etapas: ['I'],
    conceito: 'Aprender fazendo',
    explicacao: 'O conteúdo explícito das trilhas é estudado, testado no quiz e aplicado até virar know-how pessoal.',
  },
  processos: {
    funcionalidade: 'Base de Processos (busca, tags, versões)',
    rota: '/processos',
    etapas: ['C'],
    conceito: 'Memória organizacional',
    explicacao: 'Documentos são organizados, versionados e relacionados por tags, formando um repositório pesquisável.',
  },
  especialistas: {
    funcionalidade: 'Especialistas — "Quem sabe o quê"',
    rota: '/especialistas',
    etapas: ['S'],
    conceito: 'Páginas amarelas',
    explicacao: 'Nem todo conhecimento pode ser escrito. Saber quem sabe permite buscar o conhecimento tácito na fonte.',
  },
  mentorias: {
    funcionalidade: 'Pedidos de mentoria',
    rota: '/mentorias',
    etapas: ['S'],
    conceito: 'Mentoria e aprendizagem pela observação',
    explicacao: 'O contato direto com especialistas transmite experiências, macetes e julgamentos difíceis de documentar.',
  },
  mapa: {
    funcionalidade: 'Mapa de conhecimento',
    rota: '/especialistas/mapa',
    etapas: ['S', 'C'],
    conceito: 'Mapeamento do conhecimento',
    explicacao: 'Liga áreas, pessoas e competências e mostra onde o conhecimento está concentrado.',
  },
  forum: {
    funcionalidade: 'Fórum de Dúvidas',
    rota: '/forum',
    etapas: ['S', 'E'],
    conceito: 'Comunidade de prática',
    explicacao: 'Pessoas trocam experiências sobre problemas reais, e as respostas tornam explícito o que estava na cabeça dos especialistas.',
  },
  promover: {
    funcionalidade: '"Transformar em documento"',
    rota: '/forum',
    etapas: ['E', 'C'],
    conceito: 'Codificação do conhecimento',
    explicacao: 'Uma resposta validada vira documento oficial na Base de Processos, com link para a discussão de origem.',
  },
  diario: {
    funcionalidade: 'Diário de Aprendizado e mural',
    rota: '/diario',
    etapas: ['E'],
    conceito: 'Reflexão e lições aprendidas',
    explicacao: 'Escrever o que aprendeu com suas palavras transforma a experiência em conhecimento explícito e compartilhável.',
  },
  conquistas: {
    funcionalidade: 'Pontos, medalhas e ranking',
    rota: '/conquistas',
    etapas: ['S', 'E', 'C', 'I'],
    conceito: 'Cultura de compartilhamento',
    explicacao: 'Reconhecer quem compartilha incentiva o comportamento que mantém a espiral do conhecimento girando.',
  },
  painel: {
    funcionalidade: 'Painel de GC (gestor)',
    rota: '/painel',
    etapas: ['C'],
    conceito: 'Auditoria e métricas do conhecimento',
    explicacao: 'Indicadores revelam lacunas, riscos de perda de conhecimento e o fluxo da espiral SECI na empresa.',
  },
} satisfies Record<string, ConceitoModulo>;

export type ChaveConceito = keyof typeof BASE;
export const CONCEITOS: Record<ChaveConceito, ConceitoModulo> = BASE;
