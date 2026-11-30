import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, FilePlus2, Info, ThumbsUp, Trash2, Undo2 } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { usePessoa } from '../../store/hooks';
import { podePromover, podeResponder } from '../../lib/permissoes';
import { Cabecalho, Confirmar, Tag } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';
import NaoEncontrada from '../NaoEncontrada';
import { formatarDataHora, tempoRelativo } from '../../lib/datas';
import { toast } from '../../store/toast';
import { PONTOS } from '../../lib/pontuacao';

export default function PerguntaPagina() {
  const { perguntaId } = useParams();
  const u = useUsuarioLogado();
  const pessoa = usePessoa();
  const navegar = useNavigate();
  const perguntas = useDados((s) => s.perguntas);
  const documentos = useDados((s) => s.documentos);
  const { responder, votarResposta, aceitarResposta, removerPergunta } = useDados();
  const [texto, setTexto] = useState('');
  const [excluir, setExcluir] = useState(false);

  const p = perguntas.find((x) => x.id === perguntaId);
  if (!p) return <NaoEncontrada texto="Pergunta não encontrada." />;

  const autor = pessoa(p.autorId);
  const documento = documentos.find((d) => d.id === p.documentoId);
  const podeAceitar = u.id === p.autorId || u.perfil === 'gestor';
  const podeExcluir = u.id === p.autorId || u.perfil === 'gestor';
  const respostas = [...p.respostas].sort((a, b) => {
    if (a.id === p.aceitaId) return -1;
    if (b.id === p.aceitaId) return 1;
    return b.votos.length - a.votos.length || a.criadaEm.localeCompare(b.criadaEm);
  });

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    responder(p.id, u.id, texto.trim());
    setTexto('');
    toast(`Resposta publicada! +${PONTOS.resposta} pontos`);
  };

  return (
    <>
      <Link to="/forum" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-mare-700">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Fórum de Dúvidas
      </Link>
      <Cabecalho
        selo={<Selo de="forum" />}
        titulo={p.titulo}
        acoes={
          podeExcluir ? (
            <button type="button" className="btn-fantasma text-red-600 hover:bg-red-50" onClick={() => setExcluir(true)}>
              <Trash2 className="h-4 w-4" aria-hidden /> Excluir
            </button>
          ) : undefined
        }
      />

      {documento && (
        <Link to={`/processos/${documento.id}`} className="mb-5 flex items-center gap-3 rounded-lg border border-violet-300 bg-violet-50 p-4 text-violet-900 transition hover:border-violet-400">
          <BookOpen className="h-6 w-6 shrink-0" aria-hidden />
          <span className="flex-1">
            <span className="block text-xs font-semibold uppercase tracking-wide">Virou documento</span>
            <span className="block font-medium">{documento.titulo}</span>
            <span className="block text-xs">Esta discussão foi codificada na Base de Processos (Externalização → Combinação).</span>
          </span>
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      )}

      <article className="card mb-6 p-5">
        <div className="mb-3 flex items-center gap-3">
          <Avatar pessoa={autor} tamanho="md" />
          <div>
            <p className="font-medium text-slate-900">{autor?.nome}</p>
            <p className="text-xs text-slate-500">
              {autor?.cargo} · {formatarDataHora(p.criadaEm)}
            </p>
          </div>
          <span className="chip ml-auto border-slate-200 bg-slate-50 text-slate-600">{p.area}</span>
        </div>
        <p className="whitespace-pre-line text-slate-700">{p.descricao}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {p.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </article>

      <h2 className="mb-3 font-semibold text-slate-900">
        {p.respostas.length} resposta{p.respostas.length === 1 ? '' : 's'}
      </h2>

      {respostas.length === 0 && (
        <div className="card mb-5 p-5 text-sm text-slate-500">Ainda não há respostas. Os especialistas da área {p.area} costumam responder em poucas horas.</div>
      )}

      <ul className="mb-6 space-y-4">
        {respostas.map((r) => {
          const ra = pessoa(r.autorId);
          const aceita = r.id === p.aceitaId;
          const votou = r.votos.includes(u.id);
          return (
            <li key={r.id} className={`card p-5 ${aceita ? 'border-2 border-emerald-400' : ''}`}>
              {aceita && (
                <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Resposta aceita
                </p>
              )}
              <div className="mb-3 flex items-center gap-3">
                <Avatar pessoa={ra} tamanho="sm" />
                <div>
                  <Link to={`/especialistas/${ra?.id}`} className="text-sm font-medium text-slate-900 hover:text-mare-700">
                    {ra?.nome}
                  </Link>
                  <p className="text-xs text-slate-500">
                    {ra?.cargo} · {tempoRelativo(r.criadaEm)}
                  </p>
                </div>
              </div>
              <p className="whitespace-pre-line text-slate-700">{r.texto}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => votarResposta(p.id, r.id, u.id)}
                  aria-pressed={votou}
                  className={`btn btn-sm ${votou ? 'bg-mare-700 text-white hover:bg-mare-800' : 'btn-secundario'}`}
                  disabled={r.autorId === u.id}
                  title={r.autorId === u.id ? 'Você não pode votar na própria resposta' : 'Esta resposta foi útil'}
                >
                  <ThumbsUp className="h-3.5 w-3.5" aria-hidden /> Útil · {r.votos.length}
                </button>
                {podeAceitar && !aceita && (
                  <button
                    type="button"
                    className="btn-secundario btn-sm"
                    onClick={() => {
                      aceitarResposta(p.id, r.id);
                      toast(`Resposta aceita! ${ra?.nome.split(' ')[0]} ganhou +${PONTOS.aceita} pontos.`);
                    }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> Aceitar resposta
                  </button>
                )}
                {podeAceitar && aceita && !p.documentoId && (
                  <button type="button" className="btn-fantasma btn-sm" onClick={() => aceitarResposta(p.id, undefined)}>
                    <Undo2 className="h-3.5 w-3.5" aria-hidden /> Desfazer aceite
                  </button>
                )}
                {aceita && !p.documentoId && podePromover(u) && (
                  <button type="button" className="btn-destaque btn-sm ml-auto" onClick={() => navegar(`/processos/novo?origemPergunta=${p.id}`)}>
                    <FilePlus2 className="h-4 w-4" aria-hidden /> Transformar em documento
                  </button>
                )}
                {aceita && !p.documentoId && !podePromover(u) && (
                  <span className="ml-auto text-xs text-slate-500">Um especialista poderá transformar esta resposta em documento.</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {podeResponder(u) ? (
        <form onSubmit={enviar} className="card p-5">
          <label htmlFor="resposta" className="label text-base">
            Sua resposta
          </label>
          <textarea
            id="resposta"
            className="input min-h-[120px]"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Compartilhe o que você sabe: passos, macetes, a quem recorrer…"
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-xs text-slate-500">Responder vale +{PONTOS.resposta} pontos; se a resposta for aceita, +{PONTOS.aceita}.</p>
            <button type="submit" className="btn-primario" disabled={!texto.trim()}>
              Publicar resposta
            </button>
          </div>
        </form>
      ) : (
        <div className="flex items-start gap-3 rounded-lg border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>
            As respostas são dadas por especialistas e gestores. Você pode votar nas respostas úteis
            {u.id === p.autorId ? ' e marcar a que resolveu sua dúvida como aceita.' : '.'} Precisa de ajuda mais próxima?{' '}
            <Link to="/especialistas" className="font-medium underline">
              Solicite uma mentoria
            </Link>
            .
          </p>
        </div>
      )}

      <Confirmar
        aberto={excluir}
        titulo="Excluir pergunta?"
        texto="A pergunta e todas as respostas serão removidas. Documentos já criados a partir dela continuarão na Base de Processos."
        onCancelar={() => setExcluir(false)}
        onConfirmar={() => {
          removerPergunta(p.id);
          toast('Pergunta excluída.', 'info');
          navegar('/forum');
        }}
      />
    </>
  );
}
