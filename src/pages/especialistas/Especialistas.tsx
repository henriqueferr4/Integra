import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, FileText, Handshake, MessageSquare, Network, Search, UserSearch } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { buscarPessoas } from '../../lib/busca';
import { mapaCompetencias } from '../../lib/indicadores';
import { useTodosDados } from '../../store/hooks';
import { Cabecalho, EstadoVazio } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';
import SolicitarMentoria from '../../components/SolicitarMentoria';
import { tempoDeCasa } from '../../lib/datas';
import { NOME_PERFIL } from '../../lib/permissoes';
import { AREAS, type Colaborador } from '../../types';

const SUGESTOES = ['despacho aduaneiro', 'SAP', 'negociação', 'avarias', 'EDI', 'faturamento'];

export default function Especialistas() {
  const u = useUsuarioLogado();
  const dados = useTodosDados();
  const colaboradores = useDados((s) => s.colaboradores);
  const [termo, setTermo] = useState('');
  const [area, setArea] = useState('Todas');
  const [incluirNovos, setIncluirNovos] = useState(false);
  const [mentoriaCom, setMentoriaCom] = useState<Colaborador | null>(null);

  const competencias = useMemo(() => mapaCompetencias(dados), [dados]);

  const lista = useMemo(() => {
    let base = colaboradores.filter((c) => incluirNovos || c.perfil !== 'novo');
    if (area !== 'Todas') base = base.filter((c) => c.area === area);
    return buscarPessoas(base, termo);
  }, [colaboradores, incluirNovos, area, termo]);

  const t = termo.trim().toLowerCase();

  return (
    <>
      <Cabecalho
        selo={<Selo de="especialistas" />}
        titulo="Quem sabe o quê"
        subtitulo="Encontre a pessoa certa pela competência. Nem tudo está nos manuais — às vezes a melhor fonte é uma conversa de 30 minutos com quem faz isso há anos."
        acoes={
          <Link to="/especialistas/mapa" className="btn-secundario">
            <Network className="h-4 w-4" aria-hidden /> Mapa de conhecimento
          </Link>
        }
      />

      <div className="card mb-5 space-y-3 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="search"
            className="input pl-9"
            placeholder="Buscar por competência, nome ou cargo… ex.: despacho aduaneiro"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            aria-label="Buscar especialistas"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500">Experimente:</span>
          {SUGESTOES.map((s) => (
            <button key={s} type="button" onClick={() => setTermo(s)} className="chip border-slate-200 bg-white text-slate-600 hover:border-mare-300">
              {s}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select className="input sm:w-48" value={area} onChange={(e) => setArea(e.target.value)} aria-label="Filtrar por área">
            <option>Todas</option>
            {AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" className="h-4 w-4 accent-mare-700" checked={incluirNovos} onChange={(e) => setIncluirNovos(e.target.checked)} />
            Incluir colaboradores novos
          </label>
        </div>
      </div>

      {lista.length === 0 ? (
        <EstadoVazio
          icone={UserSearch}
          titulo="Ninguém encontrado com essa competência"
          texto="Pode ser uma lacuna de conhecimento na empresa. Pergunte no Fórum: alguém pode saber mesmo sem ter isso no perfil."
          acao={
            <Link to="/forum?nova=1" className="btn-primario">
              Perguntar no Fórum
            </Link>
          }
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {lista.map((c) => {
            const docs = dados.documentos.filter((d) => d.autorId === c.id).length;
            const resp = dados.perguntas.reduce((a, p) => a + p.respostas.filter((r) => r.autorId === c.id).length, 0);
            return (
              <li key={c.id} className="card flex flex-col p-5">
                <Link to={`/especialistas/${c.id}`} className="group flex items-center gap-3">
                  <Avatar pessoa={c} tamanho="lg" />
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 group-hover:text-mare-700">{c.nome}</p>
                    <p className="truncate text-sm text-slate-600">{c.cargo}</p>
                    <p className="text-xs text-slate-500">
                      {c.area} · {NOME_PERFIL[c.perfil]}
                    </p>
                  </div>
                </Link>
                <div className="mt-4 flex flex-1 flex-wrap content-start gap-1.5">
                  {c.competencias.map((comp) => {
                    const destaque = t && comp.toLowerCase().includes(t);
                    const unica = (competencias.get(comp)?.length ?? 0) === 1 && c.perfil !== 'novo';
                    return (
                      <span
                        key={comp}
                        className={`chip ${destaque ? 'border-destaque-500 bg-amber-100 text-amber-900' : 'border-slate-200 bg-slate-50 text-slate-700'}`}
                        title={unica ? 'Só esta pessoa domina esta competência' : undefined}
                      >
                        {comp}
                        {unica && <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-label="(competência única)" />}
                      </span>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1" title="Tempo de casa">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden /> {tempoDeCasa(c.admissao)}
                  </span>
                  <span className="flex items-center gap-1" title="Documentos escritos">
                    <FileText className="h-3.5 w-3.5" aria-hidden /> {docs}
                  </span>
                  <span className="flex items-center gap-1" title="Respostas no fórum">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden /> {resp}
                  </span>
                  {c.id !== u.id && c.perfil !== 'novo' && (
                    <button type="button" className="btn-secundario btn-sm ml-auto" onClick={() => setMentoriaCom(c)}>
                      <Handshake className="h-3.5 w-3.5" aria-hidden /> Mentoria
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <span className="h-2 w-2 rounded-full bg-red-500" aria-hidden /> Competência dominada por apenas uma pessoa (risco de perda de conhecimento).
      </p>

      {mentoriaCom && <SolicitarMentoria key={mentoriaCom.id} especialista={mentoriaCom} aberto onFechar={() => setMentoriaCom(null)} />}
    </>
  );
}
