import type { Colaborador, Perfil } from '../types';

export const NOME_PERFIL: Record<Perfil, string> = {
  novo: 'Colaborador novo',
  especialista: 'Especialista',
  gestor: 'Gestor',
};

export const podeEditarDocumentos = (u: Colaborador) => u.perfil === 'especialista' || u.perfil === 'gestor';
export const podeResponder = (u: Colaborador) => u.perfil === 'especialista' || u.perfil === 'gestor';
export const podePromover = (u: Colaborador) => u.perfil === 'especialista' || u.perfil === 'gestor';
export const podeVerPainel = (u: Colaborador) => u.perfil === 'gestor';
export const recebeMentorias = (u: Colaborador) => u.perfil === 'especialista' || u.perfil === 'gestor';
