import type { EtapaSeci } from '../types';

export interface InfoSeci {
  etapa: EtapaSeci;
  nome: string;
  conversao: string;
  descricao: string;
  cor: string; // hex, usado em gráficos e SVG
  classes: string; // fundo + texto + borda (selos)
  solido: string; // fundo sólido
  texto: string;
}

/** Cores fixas de cada etapa SECI, usadas em todo o sistema. */
export const SECI: Record<EtapaSeci, InfoSeci> = {
  S: {
    etapa: 'S',
    nome: 'Socialização',
    conversao: 'tácito → tácito',
    descricao: 'Conhecimento tácito compartilhado diretamente entre pessoas: conversas, mentorias, observação e prática conjunta.',
    cor: '#ea580c',
    classes: 'bg-orange-50 text-orange-800 border-orange-200',
    solido: 'bg-orange-600',
    texto: 'text-orange-700',
  },
  E: {
    etapa: 'E',
    nome: 'Externalização',
    conversao: 'tácito → explícito',
    descricao: 'A experiência pessoal é articulada em palavras, respostas, registros e modelos que outras pessoas podem ler.',
    cor: '#7c3aed',
    classes: 'bg-violet-50 text-violet-800 border-violet-200',
    solido: 'bg-violet-600',
    texto: 'text-violet-700',
  },
  C: {
    etapa: 'C',
    nome: 'Combinação',
    conversao: 'explícito → explícito',
    descricao: 'Conhecimentos explícitos são organizados, combinados, versionados e disponibilizados em repositórios pesquisáveis.',
    cor: '#0369a1',
    classes: 'bg-sky-50 text-sky-800 border-sky-200',
    solido: 'bg-sky-700',
    texto: 'text-sky-700',
  },
  I: {
    etapa: 'I',
    nome: 'Internalização',
    conversao: 'explícito → tácito',
    descricao: 'O conhecimento documentado é estudado e praticado até virar parte do repertório do colaborador ("aprender fazendo").',
    cor: '#4d7c0f',
    classes: 'bg-lime-50 text-lime-800 border-lime-200',
    solido: 'bg-lime-700',
    texto: 'text-lime-700',
  },
};

export const ETAPAS: EtapaSeci[] = ['S', 'E', 'C', 'I'];
