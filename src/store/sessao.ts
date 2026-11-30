import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useDados } from './dados';
import type { Colaborador } from '../types';

interface SessaoStore {
  usuarioId: string | null;
  entrar: (id: string) => void;
  sair: () => void;
}

export const useSessao = create<SessaoStore>()(
  persist(
    (set) => ({
      usuarioId: null,
      entrar: (id) => set({ usuarioId: id }),
      sair: () => set({ usuarioId: null }),
    }),
    { name: 'integra-sessao' },
  ),
);

/** Colaborador logado (ou null). */
export function useUsuario(): Colaborador | null {
  const id = useSessao((s) => s.usuarioId);
  const colaboradores = useDados((s) => s.colaboradores);
  return colaboradores.find((c) => c.id === id) ?? null;
}

/** Versão para páginas protegidas: o layout garante que há usuário logado. */
export function useUsuarioLogado(): Colaborador {
  const u = useUsuario();
  if (!u) throw new Error('Nenhum usuário logado');
  return u;
}
