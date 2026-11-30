import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useToast } from '../store/toast';

const ICONES = { sucesso: CheckCircle2, info: Info, erro: XCircle };
const CORES = {
  sucesso: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  info: 'border-sky-200 bg-sky-50 text-sky-900',
  erro: 'border-red-200 bg-red-50 text-red-900',
};

export default function Toaster() {
  const { toasts, fechar } = useToast();
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
      {toasts.map((t) => {
        const Icone = ICONES[t.tipo];
        return (
          <div key={t.id} role="status" className={`pointer-events-auto flex items-start gap-2 rounded-lg border px-4 py-3 text-sm shadow-lg ${CORES[t.tipo]}`}>
            <Icone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span className="flex-1">{t.texto}</span>
            <button type="button" onClick={() => fechar(t.id)} aria-label="Fechar aviso" className="opacity-60 hover:opacity-100">
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
