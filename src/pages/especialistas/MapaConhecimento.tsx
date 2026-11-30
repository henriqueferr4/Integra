import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MousePointerClick } from 'lucide-react';
import { useTodosDados } from '../../store/hooks';
import { mapaCompetencias } from '../../lib/indicadores';
import { Cabecalho } from '../../components/ui';
import Selo from '../../components/Selo';
import { AREAS, type Area } from '../../types';

const COR_AREA: Record<Area, string> = {
  Operações: '#1f6062',
  Comercial: '#1d4ed8',
  TI: '#7c3aed',
  RH: '#c2410c',
  Financeiro: '#4d7c0f',
};

const LARGURA = 1000;
const X_AREA = 95;
const X_PESSOA = 450;
const X_COMP = 720;
const LINHA = 26;
const TOPO = 30;

type No = { tipo: 'area' | 'pessoa' | 'comp'; id: string };

export default function MapaConhecimento() {
  const dados = useTodosDados();
  const navegar = useNavigate();
  const [foco, setFoco] = useState<No | null>(null);

  const { pessoas, comps, altura, yArea, yPessoa, yComp, mapa } = useMemo(() => {
    const mapa = mapaCompetencias(dados);
    const pessoas = dados.colaboradores
      .filter((c) => c.perfil !== 'novo')
      .sort((a, b) => AREAS.indexOf(a.area) - AREAS.indexOf(b.area));
    // Competências ordenadas pela posição da primeira pessoa que as domina (reduz cruzamentos)
    const comps = Array.from(mapa.keys()).sort((a, b) => {
      const ia = Math.min(...mapa.get(a)!.map((p) => pessoas.indexOf(p)));
      const ib = Math.min(...mapa.get(b)!.map((p) => pessoas.indexOf(p)));
      return ia - ib || a.localeCompare(b);
    });
    const altura = TOPO * 2 + comps.length * LINHA;
    const util = altura - TOPO * 2;
    const yComp = new Map(comps.map((c, i) => [c, TOPO + i * LINHA + LINHA / 2]));
    const yPessoa = new Map(pessoas.map((p, i) => [p.id, TOPO + ((i + 0.5) * util) / pessoas.length]));
    const yArea = new Map(AREAS.map((a, i) => [a, TOPO + ((i + 0.5) * util) / AREAS.length]));
    return { pessoas, comps, altura, yArea, yPessoa, yComp, mapa };
  }, [dados]);

  // Conjunto de nós conectados ao nó em foco
  const ativos = useMemo(() => {
    if (!foco) return null;
    const s = new Set<string>([`${foco.tipo}:${foco.id}`]);
    if (foco.tipo === 'area') {
      pessoas.filter((p) => p.area === foco.id).forEach((p) => {
        s.add(`pessoa:${p.id}`);
        p.competencias.forEach((c) => s.add(`comp:${c}`));
      });
    } else if (foco.tipo === 'pessoa') {
      const p = pessoas.find((x) => x.id === foco.id);
      if (p) {
        s.add(`area:${p.area}`);
        p.competencias.forEach((c) => s.add(`comp:${c}`));
      }
    } else {
      (mapa.get(foco.id) ?? []).forEach((p) => {
        s.add(`pessoa:${p.id}`);
        s.add(`area:${p.area}`);
      });
    }
    return s;
  }, [foco, pessoas, mapa]);

  const ativo = (tipo: No['tipo'], id: string) => !ativos || ativos.has(`${tipo}:${id}`);
  const curva = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2;
    return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
  };
  const eventos = (n: No) => ({
    onMouseEnter: () => setFoco(n),
    onMouseLeave: () => setFoco(null),
    onFocus: () => setFoco(n),
    onBlur: () => setFoco(null),
    tabIndex: 0,
    style: { cursor: 'pointer' },
  });

  return (
    <>
      <Link to="/especialistas" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-mare-700">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Quem sabe o quê
      </Link>
      <Cabecalho
        selo={<Selo de="mapa" />}
        titulo="Mapa de conhecimento"
        subtitulo="Rede que liga as áreas da Maré às pessoas e às competências que elas dominam. Competências em vermelho dependem de uma única pessoa."
      />

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 px-5 py-3 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <MousePointerClick className="h-4 w-4" aria-hidden /> Passe o mouse (ou use Tab) para destacar conexões; clique em uma pessoa para abrir o perfil.
          </span>
          <span className="ml-auto flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" aria-hidden /> 1 pessoa
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-mare-500" aria-hidden /> 2+ pessoas
          </span>
        </div>
        <div className="overflow-x-auto">
          <svg viewBox={`0 0 ${LARGURA} ${altura}`} className="min-w-[760px]" role="img" aria-label="Mapa de conhecimento: áreas, pessoas e competências">
            <text x={X_AREA} y={16} textAnchor="middle" className="fill-slate-400 text-[11px] font-semibold uppercase tracking-wider">
              Áreas
            </text>
            <text x={X_PESSOA} y={16} textAnchor="middle" className="fill-slate-400 text-[11px] font-semibold uppercase tracking-wider">
              Pessoas
            </text>
            <text x={X_COMP} y={16} className="fill-slate-400 text-[11px] font-semibold uppercase tracking-wider">
              Competências
            </text>

            {/* Arestas área → pessoa */}
            {pessoas.map((p) => (
              <path
                key={`ap-${p.id}`}
                d={curva(X_AREA + 70, yArea.get(p.area)!, X_PESSOA - 95, yPessoa.get(p.id)!)}
                fill="none"
                stroke={COR_AREA[p.area]}
                strokeWidth={2}
                opacity={ativo('pessoa', p.id) && ativo('area', p.area) ? 0.45 : 0.06}
              />
            ))}
            {/* Arestas pessoa → competência */}
            {pessoas.flatMap((p) =>
              p.competencias.map((c) => (
                <path
                  key={`pc-${p.id}-${c}`}
                  d={curva(X_PESSOA + 95, yPessoa.get(p.id)!, X_COMP - 6, yComp.get(c)!)}
                  fill="none"
                  stroke={COR_AREA[p.area]}
                  strokeWidth={1.5}
                  opacity={ativo('pessoa', p.id) && ativo('comp', c) ? 0.4 : 0.05}
                />
              )),
            )}

            {/* Nós de área */}
            {AREAS.map((a) => (
              <g key={a} {...eventos({ tipo: 'area', id: a })} opacity={ativo('area', a) ? 1 : 0.3} aria-label={`Área ${a}`}>
                <rect x={X_AREA - 70} y={yArea.get(a)! - 16} width={140} height={32} rx={16} fill={COR_AREA[a]} />
                <text x={X_AREA} y={yArea.get(a)! + 4} textAnchor="middle" className="fill-white text-[13px] font-semibold">
                  {a}
                </text>
              </g>
            ))}

            {/* Nós de pessoa */}
            {pessoas.map((p) => (
              <g
                key={p.id}
                {...eventos({ tipo: 'pessoa', id: p.id })}
                onClick={() => navegar(`/especialistas/${p.id}`)}
                onKeyDown={(e) => e.key === 'Enter' && navegar(`/especialistas/${p.id}`)}
                opacity={ativo('pessoa', p.id) ? 1 : 0.3}
                role="link"
                aria-label={`${p.nome}, ${p.cargo}`}
              >
                <rect x={X_PESSOA - 95} y={yPessoa.get(p.id)! - 18} width={190} height={36} rx={8} fill="white" stroke={COR_AREA[p.area]} strokeWidth={2} />
                <circle cx={X_PESSOA - 76} cy={yPessoa.get(p.id)!} r={11} fill={p.cor} />
                <text x={X_PESSOA - 76} y={yPessoa.get(p.id)! + 4} textAnchor="middle" className="fill-white text-[9px] font-bold">
                  {p.nome.split(' ')[0][0]}
                  {p.nome.split(' ').slice(-1)[0][0]}
                </text>
                <text x={X_PESSOA - 58} y={yPessoa.get(p.id)! - 2} className="fill-slate-800 text-[12px] font-semibold">
                  {p.nome}
                </text>
                <text x={X_PESSOA - 58} y={yPessoa.get(p.id)! + 11} className="fill-slate-500 text-[9.5px]">
                  {p.cargo.length > 30 ? p.cargo.slice(0, 29) + '…' : p.cargo}
                </text>
              </g>
            ))}

            {/* Nós de competência */}
            {comps.map((c) => {
              const n = mapa.get(c)!.length;
              return (
                <g key={c} {...eventos({ tipo: 'comp', id: c })} opacity={ativo('comp', c) ? 1 : 0.25} aria-label={`${c}: ${n} pessoa(s)`}>
                  <circle cx={X_COMP} cy={yComp.get(c)!} r={6} fill={n === 1 ? '#ef4444' : '#2f9593'} />
                  <text x={X_COMP + 12} y={yComp.get(c)! + 4} className={`text-[12px] ${n === 1 ? 'fill-red-700' : 'fill-slate-700'}`}>
                    {c}
                    {n > 1 ? ` (${n})` : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </>
  );
}
