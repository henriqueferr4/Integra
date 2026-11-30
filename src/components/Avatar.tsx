import type { Colaborador } from '../types';

const TAMANHOS = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-2xl',
};

export function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  return ((partes[0]?.[0] ?? '') + (partes.length > 1 ? partes[partes.length - 1][0] : '')).toUpperCase();
}

interface Props {
  pessoa?: Pick<Colaborador, 'nome' | 'cor'> | null;
  tamanho?: keyof typeof TAMANHOS;
}

/** Avatar gerado a partir das iniciais do nome. */
export default function Avatar({ pessoa, tamanho = 'md' }: Props) {
  const nome = pessoa?.nome ?? 'Colaborador removido';
  return (
    <span
      role="img"
      aria-label={`Foto de ${nome}`}
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold text-white ring-2 ring-white ${TAMANHOS[tamanho]}`}
      style={{ backgroundColor: pessoa?.cor ?? '#94a3b8' }}
    >
      {iniciais(nome)}
    </span>
  );
}
