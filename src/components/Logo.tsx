interface Props {
  tamanho?: number;
  comTexto?: boolean;
  claro?: boolean;
}

/** Logo do Integra: uma onda (Maré) com um ponto de luz (conhecimento). */
export default function Logo({ tamanho = 36, comTexto = true, claro = false }: Props) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={tamanho} height={tamanho} viewBox="0 0 64 64" role="img" aria-label="Logo do Integra">
        <rect width="64" height="64" rx="14" fill={claro ? '#ffffff' : '#1f6062'} />
        <path
          d="M10 40c6-6 11-6 17 0s11 6 17 0 8-5 10-4"
          fill="none"
          stroke={claro ? '#2f9593' : '#7ccdc9'}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M10 50c6-4 11-4 17 0s11 4 17 0 8-3 10-3" fill="none" stroke={claro ? '#afe3df' : '#4bb0ad'} strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="20" r="7" fill="#fbbf24" />
      </svg>
      {comTexto && (
        <span className="leading-tight">
          <span className={`block text-lg font-bold tracking-tight ${claro ? 'text-white' : 'text-mare-900'}`}>Integra</span>
          <span className={`block text-[11px] font-medium uppercase tracking-wider ${claro ? 'text-mare-200' : 'text-mare-600'}`}>
            Maré Logística
          </span>
        </span>
      )}
    </span>
  );
}
