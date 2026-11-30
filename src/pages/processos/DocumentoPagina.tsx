import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, FileText, GitBranch, History, MessagesSquare, NotebookPen, Pencil, ThumbsDown, ThumbsUp, Trash2, User } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { usePessoa } from '../../store/hooks';
import { podeEditarDocumentos } from '../../lib/permissoes';
import { Cabecalho, Confirmar, Markdown, Modal, Tag } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';
import NaoEncontrada from '../NaoEncontrada';
import { formatarData, formatarDataHora } from '../../lib/datas';
import { toast } from '../../store/toast';
import type { VersaoDocumento } from '../../types';

export default function DocumentoPagina() {
  const { docId } = useParams();
  const u = useUsuarioLogado();
  const pessoa = usePessoa();
  const navegar = useNavigate();
  const documentos = useDados((s) => s.documentos);
  const perguntas = useDados((s) => s.perguntas);
  const avaliar = useDados((s) => s.avaliarDocumento);
  const remover = useDados((s) => s.removerDocumento);
  const [excluir, setExcluir] = useState(false);
  const [versaoAberta, setVersaoAberta] = useState<VersaoDocumento | null>(null);

  const doc = documentos.find((d) => d.id === docId);
  if (!doc) return <NaoEncontrada texto="Documento não encontrado. Ele pode ter sido removido." />;

  const autor = pessoa(doc.autorId);
  const editor = pessoa(doc.ultimoEditorId);
  const pergunta = perguntas.find((p) => p.id === doc.origemPerguntaId);
  const relacionados = documentos
    .filter((d) => d.id !== doc.id)
    .map((d) => ({ d, comum: d.tags.filter((t) => doc.tags.includes(t)).length }))
    .filter((x) => x.comum > 0)
    .sort((a, b) => b.comum - a.comum)
    .slice(0, 4);
  const votouUtil = doc.votosUteis.includes(u.id);
  const votouNao = doc.votosNaoUteis.includes(u.id);
  const podeEditar = podeEditarDocumentos(u);

  return (
    <>
      <Link to="/processos" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-mare-700">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Base de Processos
      </Link>
      <Cabecalho
        selo={<Selo de="processos" />}
        titulo={doc.titulo}
        acoes={
          podeEditar ? (
            <>
              <Link to={`/processos/${doc.id}/editar`} className="btn-secundario">
                <Pencil className="h-4 w-4" aria-hidden /> Editar
              </Link>
              <button type="button" className="btn-fantasma text-red-600 hover:bg-red-50" onClick={() => setExcluir(true)}>
                <Trash2 className="h-4 w-4" aria-hidden /> Excluir
              </button>
            </>
          ) : undefined
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {(pergunta || doc.origemPerguntaId || doc.origemDiarioId) && (
            <div className="flex items-start gap-3 rounded-lg border border-violet-200 bg-violet-50 p-4 text-sm text-violet-900">
              {doc.origemDiarioId ? <NotebookPen className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> : <MessagesSquare className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
              <div>
                <p className="font-semibold">Conhecimento externalizado e codificado</p>
                {doc.origemDiarioId ? (
                  <p>
                    Este documento nasceu de um registro compartilhado no{' '}
                    <Link to="/diario?aba=mural" className="underline">
                      Diário de Aprendizado
                    </Link>
                    .
                  </p>
                ) : pergunta ? (
                  <p>
                    Este documento nasceu da discussão{' '}
                    <Link to={`/forum/${pergunta.id}`} className="font-medium underline">
                      “{pergunta.titulo}”
                    </Link>{' '}
                    no Fórum de Dúvidas.
                  </p>
                ) : (
                  <p>Este documento nasceu de uma discussão do fórum que foi removida.</p>
                )}
              </div>
            </div>
          )}

          <article className="card p-6">
            <Markdown texto={doc.conteudo} />
          </article>

          <section className="card flex flex-col items-center gap-3 p-5 text-center sm:flex-row sm:text-left" aria-label="Avaliação">
            <p className="flex-1 font-medium text-slate-800">Este documento foi útil?</p>
            <div className="flex gap-2">
              <button
                type="button"
                aria-pressed={votouUtil}
                onClick={() => {
                  avaliar(doc.id, u.id, true);
                  if (!votouUtil) toast('Obrigado pela avaliação!');
                }}
                className={`btn ${votouUtil ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'btn-secundario'}`}
              >
                <ThumbsUp className="h-4 w-4" aria-hidden /> 👍 Sim ({doc.votosUteis.length})
              </button>
              <button
                type="button"
                aria-pressed={votouNao}
                onClick={() => {
                  avaliar(doc.id, u.id, false);
                  if (!votouNao) toast('Obrigado! Os especialistas vão revisar este documento.', 'info');
                }}
                className={`btn ${votouNao ? 'bg-red-600 text-white hover:bg-red-700' : 'btn-secundario'}`}
              >
                <ThumbsDown className="h-4 w-4" aria-hidden /> 👎 Não ({doc.votosNaoUteis.length})
              </button>
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="card space-y-3 p-5 text-sm">
            <h2 className="font-semibold text-slate-900">Informações</h2>
            <div className="flex items-center gap-2">
              <Avatar pessoa={autor} tamanho="sm" />
              <div>
                <p className="text-xs text-slate-500">Autor</p>
                {autor ? (
                  <Link to={`/especialistas/${autor.id}`} className="font-medium text-slate-800 hover:text-mare-700">
                    {autor.nome}
                  </Link>
                ) : (
                  <p>—</p>
                )}
              </div>
            </div>
            {editor && editor.id !== autor?.id && (
              <p className="flex items-center gap-2 text-slate-600">
                <User className="h-4 w-4 text-slate-400" aria-hidden /> Última edição por {editor.nome}
              </p>
            )}
            <p className="flex items-center gap-2 text-slate-600">
              <GitBranch className="h-4 w-4 text-slate-400" aria-hidden /> Versão {doc.versao}
            </p>
            <p className="flex items-center gap-2 text-slate-600">
              <Calendar className="h-4 w-4 text-slate-400" aria-hidden /> Atualizado em {formatarData(doc.atualizadoEm)}
            </p>
            <p className="flex items-center gap-2 text-slate-600">
              <FileText className="h-4 w-4 text-slate-400" aria-hidden /> Categoria: {doc.categoria}
            </p>
            <div className="flex flex-wrap gap-1 pt-1">
              {doc.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-900">
              <History className="h-4 w-4 text-slate-400" aria-hidden /> Histórico de versões
            </h2>
            <ol className="space-y-3 text-sm">
              <li className="border-l-2 border-mare-500 pl-3">
                <p className="font-medium text-slate-800">v{doc.versao} · atual</p>
                <p className="text-xs text-slate-500">
                  {formatarDataHora(doc.atualizadoEm)} · {(editor ?? autor)?.nome}
                </p>
                <p className="text-xs text-slate-600">{doc.notaVersao ?? (doc.versao === 1 ? 'Criação do documento' : 'Atualização do conteúdo')}</p>
              </li>
              {[...doc.historico].reverse().map((v) => (
                <li key={v.versao} className="border-l-2 border-slate-200 pl-3">
                  <button type="button" className="text-left hover:text-mare-700" onClick={() => setVersaoAberta(v)}>
                    <span className="block font-medium text-slate-700 underline-offset-2 hover:underline">v{v.versao}</span>
                    <span className="block text-xs text-slate-500">
                      {formatarDataHora(v.data)} · {pessoa(v.autorId)?.nome}
                    </span>
                    <span className="block text-xs text-slate-600">{v.nota}</span>
                  </button>
                </li>
              ))}
            </ol>
          </section>

          <section className="card p-5">
            <h2 className="mb-3 font-semibold text-slate-900">Documentos relacionados</h2>
            {relacionados.length === 0 ? (
              <p className="text-sm text-slate-500">Nenhum documento com tags em comum.</p>
            ) : (
              <ul className="space-y-2">
                {relacionados.map(({ d, comum }) => (
                  <li key={d.id}>
                    <Link to={`/processos/${d.id}`} className="block rounded-lg border border-slate-200 p-3 text-sm hover:border-mare-300">
                      <span className="block font-medium text-slate-800">{d.titulo}</span>
                      <span className="text-xs text-slate-500">
                        {comum} tag{comum > 1 ? 's' : ''} em comum
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>

      <Modal aberto={!!versaoAberta} titulo={`Versão ${versaoAberta?.versao ?? ''} — ${versaoAberta?.titulo ?? ''}`} onFechar={() => setVersaoAberta(null)} largura="max-w-2xl">
        {versaoAberta && (
          <>
            <p className="mb-4 text-xs text-slate-500">
              {formatarDataHora(versaoAberta.data)} · {pessoa(versaoAberta.autorId)?.nome} · {versaoAberta.nota}
            </p>
            <div className="rounded-lg bg-slate-50 p-4">
              <Markdown texto={versaoAberta.conteudo} />
            </div>
          </>
        )}
      </Modal>

      <Confirmar
        aberto={excluir}
        titulo="Excluir documento?"
        texto={`"${doc.titulo}" e todo o seu histórico de versões serão removidos da Base de Processos.`}
        onCancelar={() => setExcluir(false)}
        onConfirmar={() => {
          remover(doc.id);
          toast('Documento excluído.', 'info');
          navegar('/processos');
        }}
      />
    </>
  );
}
