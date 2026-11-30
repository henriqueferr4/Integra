import { create } from 'zustand';

export type TipoToast = 'sucesso' | 'info' | 'erro';

interface Toast {
  id: number;
  texto: string;
  tipo: TipoToast;
}

interface ToastStore {
  toasts: Toast[];
  mostrar: (texto: string, tipo?: TipoToast) => void;
  fechar: (id: number) => void;
}

let contador = 0;

export const useToast = create<ToastStore>()((set, get) => ({
  toasts: [],
  mostrar: (texto, tipo = 'sucesso') => {
    const id = ++contador;
    set({ toasts: [...get().toasts, { id, texto, tipo }] });
    setTimeout(() => get().fechar(id), 3500);
  },
  fechar: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));

/** Atalho para usar fora de componentes ou em handlers. */
export const toast = (texto: string, tipo?: TipoToast) => useToast.getState().mostrar(texto, tipo);
