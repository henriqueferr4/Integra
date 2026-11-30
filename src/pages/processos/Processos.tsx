import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileSearch, MessagesSquare, NotebookPen, Plus, Search, ThumbsUp, X } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { usePessoa } from '../../store/hooks';
import { buscarDocumentos } from '../../lib/busca';
import { podeEditarDocumentos } from '../../lib/permissoes';
import { markdownParaTexto } from '../../lib/markdown';
import { Cabecalho, EstadoVazio, Tag } from '../../components/ui';
import Selo from '../../components/Selo';
import { formatarData } from '../../lib/datas';
import { CATEGORIAS } from '../../types';

export default function Processos() {
  const u = useUsuarioLogado();
  const pessoa = usePessoa();
  const documentos = useDados((s) => s.documentos);
  const [termo, setTermo] = useState('');
  const [categoria, setCategoria] = useState('Todas');
  const [tag, setTag] = useState<string | null>(null);

  const tagsPopulares = useMemo(() => {
    const cont = new Map<string, number>();
    documentos.forEach((d) => d.tags.forEach((t) => cont.set(t, (cont.get(t) ?? 0) + 1)));
    return Array.from(cont.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 14)
      .map(([t]) => t);
  }, [documentos]);

  const resultados = useMemo(() => {
    let base = termo.trim() ? buscarDocumentos(documentos, termo) : [...documentos].sort((a, b) => b.atualizadoEm.localeCompare(a.atualizadoEm));
    if (categoria !== 'Todas') base = base.filter((d) => d.categoria === categoria);
    if (tag) base = base.filter((d) => d.tags.includes(tag));
    return base;
  }, [documentos, termo, categoria, tag]);

  const filtrando = termo || categoria !== 'Todas' || tag;

  return (
    <>
      <Cabecalho
        selo={<Selo de="processos" />}
        titulo="Base de Processos"
        subtitulo="Procedimentos operacionais (POPs), políticas e manuais da Maré. Pesquise por palavras, filtre por categoria ou tag e avalie se o documento foi útil."
        acoes={
          podeEditarDocumentos(u) ? (
            <Link to="/processos/novo" className="btn-primario">
              <Plus className="h-4 w-4" aria-hidden /> Novo documento
            </Link>
          ) : undefined
        }
      />

      <div className="card mb-5 space-y-4 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="search"
            className="input pl-9"
            placeholder="Buscar documentos… ex.: avaria, reembolso, chamado, sap"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            aria-label="Buscar documentos"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por categoria">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500">Categoria:</span>
          {['Todas', ...CATEGORIAS].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoria(c)}
              aria-pressed={categoria === c}
              className={`chip ${categoria === c ? 'border-mare-700 bg-mare-700 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-mare-300'}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por tag">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500">Tags:</span>
          {tagsPopulares.map((t) => (
            <Tag key={t} ativo={tag === t} onClick={() => setTag(tag === t ? null : t)}>
              {t}
            </Tag>
          ))}
        </div>
        {filtrando && (
          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm text-slate-500">
            <span>
              {resultados.length} documento{resultados.length === 1 ? '' : 's'} encontrado{resultados.length === 1 ? '' : 's'}
            </span>
            <button
              type="button"
              className="btn-fantasma btn-sm"
              onClick={() => {
                setTermo('');
                setCategoria('Todas');
                setTag(null);
              }}
            >
              <X className="h-3.5 w-3.5" aria-hidden /> Limpar filtros
            </button>
          </div>
        )}
      </div>

      {resultados.length === 0 ? (
        <EstadoVazio
          icone={FileSearch}
          titulo="Nenhum documento encontrado"
          texto="Não achou o que procurava? Isso pode ser uma lacuna de conhecimento. Pergunte no Fórum — a resposta pode virar o próximo documento."
          acao={
            <Link to="/forum?nova=1" className="btn-primario">
              <MessagesSquare className="h-4 w-4" aria-hidden /> Perguntar no Fórum
            </Link>
          }
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {resultados.map((d) => {
            const autor = pessoa(d.autorId);
            return (
              <li key={d.id}>
                <Link to={`/processos/${d.id}`} className="card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="chip border-sky-200 bg-sky-50 text-sky-800">{d.categoria}</span>
                    {d.origemPerguntaId && (
                      <span className="chip border-violet-200 bg-violet-50 text-violet-800">
                        <MessagesSquare className="h-3 w-3" aria-hidden /> Nasceu no fórum
                      </span>
                    )}
                    {d.origemDiarioId && (
                      <span className="chip border-violet-200 bg-violet-50 text-violet-800">
                        <NotebookPen className="h-3 w-3" aria-hidden /> Nasceu no diário
                      </span>
                    )}
                  </div>
                  <h2 className="font-semibold text-slate-900 group-hover:text-mare-700">{d.titulo}</h2>
                  <p className="mt-1 line-clamp-2 flex-1 text-sm text-slate-600">{markdownParaTexto(d.conteudo).slice(0, 180)}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {d.tags.slice(0, 4).map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <span>{autor?.nome ?? '—'}</span>
                    <span>v{d.versao}</span>
                    <span>{formatarData(d.atualizadoEm)}</span>
                    <span className="ml-auto flex items-center gap-1">
                      <ThumbsUp className="h-3.5 w-3.5" aria-hidden /> {d.votosUteis.length}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
