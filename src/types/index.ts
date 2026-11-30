export type Perfil = 'novo' | 'especialista' | 'gestor';

export type Area = 'Operações' | 'Comercial' | 'TI' | 'RH' | 'Financeiro';

export const AREAS: Area[] = ['Operações', 'Comercial', 'TI', 'RH', 'Financeiro'];

export type EtapaSeci = 'S' | 'E' | 'C' | 'I';

export interface Colaborador {
  id: string;
  nome: string;
  cargo: string;
  area: Area;
  perfil: Perfil;
  admissao: string; // ISO
  competencias: string[];
  bio: string;
  cor: string; // cor de fundo do avatar (hex)
  mentorId?: string;
  trilhasDesignadas?: string[];
}

export interface QuestaoQuiz {
  pergunta: string;
  opcoes: string[];
  correta: number;
}

export interface Modulo {
  id: string;
  titulo: string;
  duracaoMin: number;
  conteudo: string[]; // parágrafos
  quiz: QuestaoQuiz[];
}

export interface Trilha {
  id: string;
  titulo: string;
  descricao: string;
  area: Area | 'Todas';
  modulos: Modulo[];
}

export interface ProgressoModulo {
  usuarioId: string;
  trilhaId: string;
  moduloId: string;
  concluidoEm: string;
  acertos: number;
}

export type CategoriaDoc = 'Operações' | 'Comercial' | 'TI' | 'RH' | 'Financeiro' | 'Segurança e Qualidade';

export const CATEGORIAS: CategoriaDoc[] = ['Operações', 'Comercial', 'TI', 'RH', 'Financeiro', 'Segurança e Qualidade'];

export interface VersaoDocumento {
  versao: number;
  titulo: string;
  conteudo: string;
  autorId: string;
  data: string;
  nota: string;
}

export interface Documento {
  id: string;
  titulo: string;
  categoria: CategoriaDoc;
  tags: string[];
  autorId: string;
  criadoEm: string;
  atualizadoEm: string;
  versao: number;
  conteudo: string; // markdown
  historico: VersaoDocumento[]; // versões anteriores
  ultimoEditorId?: string; // quem publicou a versão vigente (se diferente do autor)
  notaVersao?: string; // nota da versão vigente
  votosUteis: string[];
  votosNaoUteis: string[];
  origemPerguntaId?: string;
  origemDiarioId?: string;
}

export interface Resposta {
  id: string;
  autorId: string;
  texto: string;
  criadaEm: string;
  votos: string[];
}

export interface Pergunta {
  id: string;
  titulo: string;
  descricao: string;
  tags: string[];
  area: Area;
  autorId: string;
  criadaEm: string;
  respostas: Resposta[];
  aceitaId?: string;
  documentoId?: string;
}

export interface RegistroDiario {
  id: string;
  autorId: string;
  data: string;
  texto: string;
  trilhaId?: string;
  moduloId?: string;
  tags: string[];
  compartilhado: boolean;
  sugeridoDoc?: boolean;
  documentoId?: string;
}

export interface ItemChecklist {
  id: string;
  titulo: string;
  descricao: string;
}

export type StatusMentoria = 'pendente' | 'aceita' | 'recusada';

export interface Mentoria {
  id: string;
  solicitanteId: string;
  especialistaId: string;
  tema: string;
  mensagem: string;
  horario: string; // ISO (datetime-local)
  status: StatusMentoria;
  criadaEm: string;
  respostaEspecialista?: string;
}

export interface Dados {
  colaboradores: Colaborador[];
  progresso: ProgressoModulo[];
  documentos: Documento[];
  perguntas: Pergunta[];
  diario: RegistroDiario[];
  checklist: ItemChecklist[];
  checklistFeito: Record<string, string[]>;
  mentorias: Mentoria[];
}
