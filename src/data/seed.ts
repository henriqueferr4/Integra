import type { Dados } from '../types';
import { seedChecklist, seedColaboradores } from './colaboradores';
import { seedDocumentos } from './documentos';
import { seedPerguntas } from './forum';
import { seedChecklistFeito, seedDiario, seedMentorias, seedProgresso } from './diario';

/** Gera um conjunto novo de dados de demonstração (datas relativas a hoje). */
export function criarSeed(): Dados {
  return {
    colaboradores: seedColaboradores(),
    progresso: seedProgresso(),
    documentos: seedDocumentos(),
    perguntas: seedPerguntas(),
    diario: seedDiario(),
    checklist: seedChecklist(),
    checklistFeito: seedChecklistFeito(),
    mentorias: seedMentorias(),
  };
}
