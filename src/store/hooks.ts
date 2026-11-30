import { useCallback } from 'react';
import { useDados } from './dados';

/** Retorna uma função que busca um colaborador pelo id. */
export function usePessoa() {
  const colaboradores = useDados((s) => s.colaboradores);
  return useCallback((id: string | undefined) => colaboradores.find((c) => c.id === id) ?? null, [colaboradores]);
}

/** Dados "crus" (sem as ações) para os cálculos de indicadores. */
export function useTodosDados() {
  const colaboradores = useDados((s) => s.colaboradores);
  const progresso = useDados((s) => s.progresso);
  const documentos = useDados((s) => s.documentos);
  const perguntas = useDados((s) => s.perguntas);
  const diario = useDados((s) => s.diario);
  const checklist = useDados((s) => s.checklist);
  const checklistFeito = useDados((s) => s.checklistFeito);
  const mentorias = useDados((s) => s.mentorias);
  return { colaboradores, progresso, documentos, perguntas, diario, checklist, checklistFeito, mentorias };
}
