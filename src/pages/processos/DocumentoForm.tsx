import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Eye, Lock, MessagesSquare, NotebookPen, Pencil, Save } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { usePessoa } from '../../store/hooks';
import { podeEditarDocumentos } from '../../lib/permissoes';
import { parseTags } from '../../lib/busca';
import { Cabecalho, EstadoVazio, Markdown } from '../../components/ui';
import Selo from '../../components/Selo';
import NaoEncontrada from '../NaoEncontrada';
import { toast } from '../../store/toast';
import { PONTOS } from '../../lib/pontuacao';
import { CATEGORIAS, type CategoriaDoc } from '../../types';

export default function DocumentoForm() {
  const { docId } = useParams();
  const [params] = useSearchParams();
  const u = useUsuarioLogado();
  const pessoa = usePessoa();
  const navegar = useNavigate();
  const { documentos, perguntas, diario, criarDocumento, editarDocumento } = useDados();

  const existente = docId ? documentos.find((d) => d.id === docId) : undefined;
  const origemPergunta = perguntas.find((p) => p.id === params.get('origemPergunta'));
  const origemDiario = diario.find((r) => r.id === params.get('origemDiario'));

  // Valores iniciais (edição, promoção de resposta do fórum, registro do diário ou novo)
  const [inicial] = useState(() => {
    if (existente) return { titulo: existente.titulo, categoria: existente.categoria, tags: existente.tags.join(', '), conteudo: existente.conteudo };
    if (origemPergunta) {
      const aceita = origemPergunta.respostas.find((r) => r.id === origemPergunta.aceitaId);
      const autorResp = pessoa(aceita?.autorId);
      return {
        titulo: origemPergunta.titulo,
        categoria: origemPergunta.area as CategoriaDoc,
        tags: origemPergunta.tags.join(', '),
        conteudo: `> Documento criado a partir de uma discussão do Fórum de Dúvidas.\n\n## Contexto\n${origemPergunta.descricao}\n\n## Orientação\n${aceita?.texto ?? ''}\n\n## Quem consultar\nResposta validada de **${autorResp?.nome ?? 'especialista'}** (${autorResp?.cargo ?? ''}).`,
      };
    }
    if (origemDiario) {
      const autor = pessoa(origemDiario.autorId);
      return {
        titulo: '',
        categoria: (autor?.area ?? 'Operações') as CategoriaDoc,
        tags: origemDiario.tags.join(', '),
        conteudo: `> Documento criado a partir de um registro compartilhado no Diário de Aprendizado.\n\n## Aprendizado\n${origemDiario.texto}\n\n## Como aplicar\n1. \n\n## Contribuição\nRegistro original de **${autor?.nome ?? 'colaborador'}**.`,
      };
    }
    return { titulo: '', categoria: 'Operações' as CategoriaDoc, tags: '', conteudo: '## Objetivo\n\n## Etapas\n1. \n\n## Pontos de atenção\n- ' };
  });

  const [titulo, setTitulo] = useState(inicial.titulo);
  const [categoria, setCategoria] = useState<CategoriaDoc>(inicial.categoria);
  const [tags, setTags] = useState(inicial.tags);
  const [conteudo, setConteudo] = useState(inicial.conteudo);
  const [nota, setNota] = useState('');
  const [aba, setAba] = useState<'editar' | 'previa'>('editar');

  if (!podeEditarDocumentos(u))
    return (
      <EstadoVazio
        icone={Lock}
        titulo="Apenas especialistas e gestores podem escrever documentos"
        texto="Você pode contribuir perguntando no Fórum ou compartilhando aprendizados no Diário — os especialistas transformam o melhor conteúdo em documentos."
        acao={
          <Link to="/processos" className="btn-primario">
            Voltar à Base de Processos
          </Link>
        }
      />
    );
  if (docId && !existente) return <NaoEncontrada texto="Documento não encontrado." />;

  const salvar = (e: React.FormEvent) => {
    e.preventDefault();
    const dados = { titulo: titulo.trim(), categoria, tags: parseTags(tags), conteudo };
    if (existente) {
      editarDocumento(existente.id, dados, u.id, nota.trim());
      toast(`Documento atualizado para a versão ${existente.versao + 1}.`);
      navegar(`/processos/${existente.id}`);
    } else {
      const id = criarDocumento({ ...dados, origemPerguntaId: origemPergunta?.id, origemDiarioId: origemDiario?.id }, u.id);
      toast(`Documento publicado na Base de Processos! +${PONTOS.documento} pontos`);
      navegar(`/processos/${id}`);
    }
  };

  return (
    <>
      <Link to={existente ? `/processos/${existente.id}` : '/processos'} className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-mare-700">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Voltar
      </Link>
      <Cabecalho
        selo={<Selo de={origemPergunta || origemDiario ? 'promover' : 'processos'} />}
        titulo={existente ? `Editar: ${existente.titulo}` : origemPergunta || origemDiario ? 'Transformar em documento' : 'Novo documento'}
        subtitulo={
          existente
            ? `Ao salvar, a versão ${existente.versao} vai para o histórico e o documento passa para a versão ${existente.versao + 1}.`
            : 'Escreva em Markdown: ## para títulos, - para listas, 1. para passos e **negrito**.'
        }
      />

      {(origemPergunta || origemDiario) && !existente && (
        <div className="mb-5 flex items-start gap-3 rounded-lg border border-violet-200 bg-violet-50 p-4 text-sm text-violet-900">
          {origemPergunta ? <MessagesSquare className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> : <NotebookPen className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
          <p>
            {origemPergunta ? (
              <>
                O conteúdo foi pré-preenchido a partir da resposta aceita em <strong>“{origemPergunta.titulo}”</strong>. Revise, complemente e publique — o documento
                manterá um link para a discussão de origem.
              </>
            ) : (
              <>O conteúdo foi pré-preenchido a partir de um registro do Diário. Dê um título, organize os passos e publique.</>
            )}
          </p>
        </div>
      )}

      <form onSubmit={salvar} className="card space-y-4 p-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor="f-titulo" className="label">
              Título *
            </label>
            <input id="f-titulo" required className="input" value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex.: Procedimento de…" />
          </div>
          <div>
            <label htmlFor="f-cat" className="label">
              Categoria
            </label>
            <select id="f-cat" className="input" value={categoria} onChange={(e) => setCategoria(e.target.value as CategoriaDoc)}>
              {CATEGORIAS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="f-tags" className="label">
            Tags (separadas por vírgula)
          </label>
          <input id="f-tags" className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="contêiner, gate, vistoria" />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="label mb-0" id="l-conteudo">
              Conteúdo *
            </span>
            <div className="inline-flex rounded-lg border border-slate-200 p-0.5" role="tablist">
              <button type="button" role="tab" aria-selected={aba === 'editar'} onClick={() => setAba('editar')} className={`btn btn-sm ${aba === 'editar' ? 'bg-slate-100' : ''}`}>
                <Pencil className="h-3.5 w-3.5" aria-hidden /> Escrever
              </button>
              <button type="button" role="tab" aria-selected={aba === 'previa'} onClick={() => setAba('previa')} className={`btn btn-sm ${aba === 'previa' ? 'bg-slate-100' : ''}`}>
                <Eye className="h-3.5 w-3.5" aria-hidden /> Pré-visualizar
              </button>
            </div>
          </div>
          {aba === 'editar' ? (
            <textarea aria-labelledby="l-conteudo" required className="input min-h-[360px] font-mono text-[13px]" value={conteudo} onChange={(e) => setConteudo(e.target.value)} />
          ) : (
            <div className="min-h-[360px] rounded-lg border border-slate-200 p-4">
              <Markdown texto={conteudo} />
            </div>
          )}
        </div>

        {existente && (
          <div>
            <label htmlFor="f-nota" className="label">
              O que mudou nesta versão?
            </label>
            <input id="f-nota" className="input" value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Ex.: Atualização do prazo de solicitação" />
          </div>
        )}

        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <Link to={existente ? `/processos/${existente.id}` : '/processos'} className="btn-secundario">
            Cancelar
          </Link>
          <button type="submit" className="btn-primario" disabled={!titulo.trim() || !conteudo.trim()}>
            <Save className="h-4 w-4" aria-hidden /> {existente ? 'Salvar nova versão' : 'Publicar documento'}
          </button>
        </div>
      </form>
    </>
  );
}
