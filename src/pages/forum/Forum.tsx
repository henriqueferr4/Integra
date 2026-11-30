import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, CheckCircle2, MessageCircle, MessageCircleQuestion, Plus, Search } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { usePessoa } from '../../store/hooks';
import { buscarPerguntas, parseTags } from '../../lib/busca';
import { Cabecalho, EstadoVazio, Modal, Tag } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';
import { tempoRelativo } from '../../lib/datas';
import { toast } from '../../store/toast';
import { AREAS, type Area } from '../../types';

const STATUS = [
  { id: 'todas', rotulo: 'Todas' },
  { id: 'sem', rotulo: 'Sem resposta' },
  { id: 'abertas', rotulo: 'Sem resposta aceita' },
  { id: 'aceitas', rotulo: 'Resolvidas' },
  { id: 'doc', rotulo: 'Viraram documento' },
] as const;

export default function Forum() {
  const u = useUsuarioLogado();
  const pessoa = usePessoa();
  const navegar = useNavigate();
  const [params, setParams] = useSearchParams();
  const perguntas = useDados((s) => s.perguntas);
  const criarPergunta = useDados((s) => s.criarPergunta);

  const [termo, setTermo] = useState('');
  const [area, setArea] = useState('Todas');
  const [status, setStatus] = useState<(typeof STATUS)[number]['id']>('todas');

  const novaAberta = params.get('nova') === '1';
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tags, setTags] = useState('');
  const [areaNova, setAreaNova] = useState<Area>(u.area);

  const lista = useMemo(() => {
    let base = termo.trim() ? buscarPerguntas(perguntas, termo) : [...perguntas].sort((a, b) => b.criadaEm.localeCompare(a.criadaEm));
    if (area !== 'Todas') base = base.filter((p) => p.area === area);
    if (status === 'sem') base = base.filter((p) => p.respostas.length === 0);
    if (status === 'abertas') base = base.filter((p) => !p.aceitaId);
    if (status === 'aceitas') base = base.filter((p) => p.aceitaId);
    if (status === 'doc') base = base.filter((p) => p.documentoId);
    return base;
  }, [perguntas, termo, area, status]);

  const fechar = () => setParams({}, { replace: true });

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const id = criarPergunta({ titulo: titulo.trim(), descricao: descricao.trim(), tags: parseTags(tags), area: areaNova }, u.id);
    toast('Pergunta publicada! Os especialistas da área serão notificados.');
    setTitulo('');
    setDescricao('');
    setTags('');
    navegar(`/forum/${id}`);
  };

  return (
    <>
      <Cabecalho
        selo={<Selo de="forum" />}
        titulo="Fórum de Dúvidas"
        subtitulo="Uma comunidade de prática: pergunte, responda e vote. As respostas aceitas podem ser transformadas em documentos oficiais pelos especialistas."
        acoes={
          <button type="button" className="btn-primario" onClick={() => setParams({ nova: '1' })}>
            <Plus className="h-4 w-4" aria-hidden /> Fazer pergunta
          </button>
        }
      />

      <div className="card mb-5 space-y-3 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input type="search" className="input pl-9" placeholder="Buscar perguntas…" value={termo} onChange={(e) => setTermo(e.target.value)} aria-label="Buscar perguntas" />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select className="input sm:w-48" value={area} onChange={(e) => setArea(e.target.value)} aria-label="Filtrar por área">
            <option>Todas</option>
            {AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por situação">
            {STATUS.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={status === s.id}
                onClick={() => setStatus(s.id)}
                className={`chip px-3 py-1 ${status === s.id ? 'border-mare-700 bg-mare-700 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-mare-300'}`}
              >
                {s.rotulo}
              </button>
            ))}
          </div>
        </div>
      </div>

      {lista.length === 0 ? (
        <EstadoVazio
          icone={MessageCircleQuestion}
          titulo="Nenhuma pergunta encontrada"
          texto="Seja a primeira pessoa a perguntar sobre isso — sua dúvida provavelmente é a de outros colegas também."
          acao={
            <button type="button" className="btn-primario" onClick={() => setParams({ nova: '1' })}>
              Fazer pergunta
            </button>
          }
        />
      ) : (
        <ul className="space-y-3">
          {lista.map((p) => {
            const autor = pessoa(p.autorId);
            return (
              <li key={p.id}>
                <Link to={`/forum/${p.id}`} className="card flex gap-4 p-4 transition hover:border-mare-300 sm:p-5">
                  <div
                    className={`hidden w-20 shrink-0 flex-col items-center justify-center rounded-lg border text-center sm:flex ${
                      p.aceitaId ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : p.respostas.length ? 'border-slate-200 text-slate-600' : 'border-orange-200 bg-orange-50 text-orange-700'
                    }`}
                  >
                    <span className="text-xl font-bold">{p.respostas.length}</span>
                    <span className="text-[11px]">resposta{p.respostas.length === 1 ? '' : 's'}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      {p.documentoId && (
                        <span className="chip border-violet-200 bg-violet-50 text-violet-800">
                          <BookOpen className="h-3 w-3" aria-hidden /> Virou documento
                        </span>
                      )}
                      {p.aceitaId && (
                        <span className="chip border-emerald-200 bg-emerald-50 text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" aria-hidden /> Resolvida
                        </span>
                      )}
                      {!p.respostas.length && <span className="chip border-orange-200 bg-orange-50 text-orange-800">Aguardando resposta</span>}
                      <span className="chip border-slate-200 bg-slate-50 text-slate-600">{p.area}</span>
                    </div>
                    <h2 className="font-semibold text-slate-900">{p.titulo}</h2>
                    <p className="mt-0.5 line-clamp-1 text-sm text-slate-600">{p.descricao}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {p.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                      <span className="ml-auto flex items-center gap-2 text-xs text-slate-500">
                        <Avatar pessoa={autor} tamanho="xs" /> {autor?.nome.split(' ')[0]} · {tempoRelativo(p.criadaEm)}
                        <span className="flex items-center gap-1 sm:hidden">
                          <MessageCircle className="h-3 w-3" aria-hidden /> {p.respostas.length}
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <Modal aberto={novaAberta} titulo="Nova pergunta" onFechar={fechar}>
        <form onSubmit={enviar}>
          <label htmlFor="p-titulo" className="label">
            Título da pergunta *
          </label>
          <input id="p-titulo" required className="input" value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex.: Como faço para…?" />
          <label htmlFor="p-desc" className="label mt-3">
            Descrição *
          </label>
          <textarea id="p-desc" required className="input min-h-[110px]" value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Conte o contexto: o que aconteceu, o que você já tentou…" />
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="p-area" className="label">
                Área
              </label>
              <select id="p-area" className="input" value={areaNova} onChange={(e) => setAreaNova(e.target.value as Area)}>
                {AREAS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="p-tags" className="label">
                Tags (separadas por vírgula)
              </label>
              <input id="p-tags" className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="faturamento, sap" />
            </div>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" className="btn-secundario" onClick={fechar}>
              Cancelar
            </button>
            <button type="submit" className="btn-primario" disabled={!titulo.trim() || !descricao.trim()}>
              Publicar pergunta
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
