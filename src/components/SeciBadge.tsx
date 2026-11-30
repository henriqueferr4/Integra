import { useId } from 'react';
import { Info } from 'lucide-react';
import type { EtapaSeci } from '../types';
import { SECI } from '../lib/seci';

interface Props {
  etapas: EtapaSeci[];
  conceito: string;
  explicacao?: string;
}

/**
 * Selo que indica a etapa do modelo SECI e o conceito de GC aplicado no módulo.
 * O tooltip abre ao passar o mouse ou ao focar pelo teclado.
 */
export default function SeciBadge({ etapas, conceito, explicacao }: Props) {
  const principal = SECI[etapas[0]];
  const id = useId();
  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        className={`chip ${principal.classes} cursor-help gap-1.5`}
        aria-describedby={id}
      >
        <span className="flex -space-x-1">
          {etapas.map((e) => (
            <span key={e} className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-white ring-1 ring-white ${SECI[e].solido}`}>
              {e}
            </span>
          ))}
        </span>
        <span>{etapas.map((e) => SECI[e].nome).join(' + ')}</span>
        <span className="hidden font-normal opacity-75 sm:inline">· {conceito}</span>
        <Info className="h-3 w-3 opacity-60" aria-hidden />
      </button>
      <span
        role="tooltip"
        id={id}
        className="pointer-events-none absolute left-0 top-full z-30 mt-2 w-72 rounded-lg bg-slate-900 p-3 text-xs leading-relaxed text-slate-100 opacity-0 shadow-xl transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
      >
        {etapas.map((e) => (
          <span key={e} className="mb-1.5 block">
            <strong className="text-white">
              {SECI[e].nome} ({SECI[e].conversao}):
            </strong>{' '}
            {SECI[e].descricao}
          </span>
        ))}
        <span className="mt-2 block border-t border-slate-700 pt-2">
          <strong className="text-destaque-400">Conceito de GC: {conceito}.</strong> {explicacao}
        </span>
      </span>
    </span>
  );
}
