import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { markdownParaHtml } from '../lib/markdown';

// ─── Cabeçalho de página ──────────────────────────────────────────

export function Cabecalho({ titulo, subtitulo, selo, acoes }: { titulo: string; subtitulo?: string; selo?: ReactNode; acoes?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        {selo && <div className="mb-2">{selo}</div>}
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{titulo}</h1>
        {subtitulo && <p className="mt-1 max-w-3xl text-sm text-slate-600">{subtitulo}</p>}
      </div>
      {acoes && <div className="flex shrink-0 flex-wrap gap-2">{acoes}</div>}
    </div>
  );
}

// ─── Barra de progresso ───────────────────────────────────────────

export function BarraProgresso({ valor, cor = 'bg-mare-600', rotulo }: { valor: number; cor?: string; rotulo?: string }) {
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
      role="progressbar"
      aria-valuenow={valor}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={rotulo ?? 'Progresso'}
    >
      <div className={`h-full rounded-full transition-all ${cor}`} style={{ width: `${Math.min(100, Math.max(0, valor))}%` }} />
    </div>
  );
}

// ─── Tag ──────────────────────────────────────────────────────────

export function Tag({ children, ativo, onClick }: { children: ReactNode; ativo?: boolean; onClick?: () => void }) {
  const classes = `chip ${ativo ? 'border-mare-600 bg-mare-600 text-white' : 'border-slate-200 bg-slate-100 text-slate-700'}`;
  if (onClick)
    return (
      <button type="button" onClick={onClick} className={`${classes} hover:border-mare-400`} aria-pressed={ativo}>
        #{children}
      </button>
    );
  return <span className={classes}>#{children}</span>;
}

// ─── Estado vazio ─────────────────────────────────────────────────

export function EstadoVazio({ icone: Icone, titulo, texto, acao }: { icone: LucideIcon; titulo: string; texto?: string; acao?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center px-6 py-12 text-center">
      <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-mare-50 text-mare-600">
        <Icone className="h-6 w-6" aria-hidden />
      </span>
      <p className="font-semibold text-slate-800">{titulo}</p>
      {texto && <p className="mt-1 max-w-md text-sm text-slate-500">{texto}</p>}
      {acao && <div className="mt-4">{acao}</div>}
    </div>
  );
}

// ─── Indicador (KPI) ──────────────────────────────────────────────

export function Indicador({ icone: Icone, rotulo, valor, detalhe, cor = 'text-mare-700 bg-mare-50' }: { icone: LucideIcon; rotulo: string; valor: ReactNode; detalhe?: string; cor?: string }) {
  return (
    <div className="card flex items-start gap-3 p-4">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${cor}`}>
        <Icone className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{rotulo}</p>
        <p className="text-2xl font-bold text-slate-900">{valor}</p>
        {detalhe && <p className="text-xs text-slate-500">{detalhe}</p>}
      </div>
    </div>
  );
}

// ─── Markdown ─────────────────────────────────────────────────────

export function Markdown({ texto }: { texto: string }) {
  return <div className="md" dangerouslySetInnerHTML={{ __html: markdownParaHtml(texto) }} />;
}

// ─── Modal ────────────────────────────────────────────────────────

export function Modal({ aberto, titulo, onFechar, children, largura = 'max-w-lg' }: { aberto: boolean; titulo: string; onFechar: () => void; children: ReactNode; largura?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const fecharRef = useRef(onFechar);
  fecharRef.current = onFechar;

  useEffect(() => {
    if (!aberto) return;
    const anterior = document.activeElement as HTMLElement | null;
    const foco = ref.current?.querySelector<HTMLElement>('input, textarea, select, button:not([data-fechar])');
    foco?.focus();
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && fecharRef.current();
    window.addEventListener('keydown', tecla);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', tecla);
      document.body.style.overflow = '';
      anterior?.focus();
    };
  }, [aberto]);

  if (!aberto) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onFechar()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={titulo} className={`card max-h-[92vh] w-full overflow-y-auto rounded-b-none sm:rounded-xl ${largura}`}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-3">
          <h2 className="font-semibold text-slate-900">{titulo}</h2>
          <button type="button" data-fechar onClick={onFechar} className="btn-fantasma rounded-full p-1.5" aria-label="Fechar">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

// ─── Confirmação ──────────────────────────────────────────────────

export function Confirmar({ aberto, titulo, texto, rotuloConfirmar = 'Excluir', onConfirmar, onCancelar }: { aberto: boolean; titulo: string; texto: string; rotuloConfirmar?: string; onConfirmar: () => void; onCancelar: () => void }) {
  return (
    <Modal aberto={aberto} titulo={titulo} onFechar={onCancelar} largura="max-w-md">
      <p className="text-sm text-slate-600">{texto}</p>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" className="btn-secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="button" className="btn-perigo" onClick={onConfirmar}>
          {rotuloConfirmar}
        </button>
      </div>
    </Modal>
  );
}
