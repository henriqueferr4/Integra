import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, FilePlus2, Globe2, Lock, NotebookPen, Plus, Sparkles, Trash2, Users } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { usePessoa } from '../../store/hooks';
import { TRILHAS } from '../../data/trilhas';
import { Cabecalho, Confirmar, EstadoVazio, Modal, Tag } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';
import { formatarData, tempoRelativo } from '../../lib/datas';
import { parseTags } from '../../lib/busca';
import { podePromover } from '../../lib/permissoes';
import { toast } from '../../store/toast';
import { PONTOS } from '../../lib/pontuacao';
import type { RegistroDiario } from '../../types';

function nomeModulo(r: RegistroDiario) {
  const t = TRILHAS.find((x) => x.id === r.trilhaId);
  const m = t?.modulos.find((x) => x.id === r.moduloId);
  if (!t) return null;
  return m ? `${t.titulo} › ${m.titulo}` : t.titulo;
}

export default function Diario() {
  const u = useUsuarioLogado();
  const pessoa = usePessoa();
  const navegar = useNavigate();
  const [params, setParams] = useSearchParams();
  const diario = useDados((s) => s.diario);
  const { adicionarDiario, atualizarDiario, removerDiario } = useDados();

  const aba = params.get('aba') === 'mural' ? 'mural' : 'meu';
  const novoAberto = params.get('novo') === '1';
  const [excluir, setExcluir] = useState<RegistroDiario | null>(null);

  // formulário
  const [texto, setTexto] = useState('');
  const [modulo, setModulo] = useState('');
  const [tags, setTags] = useState('');
  const [compartilhar, setCompartilhar] = useState(false);

  const fecharNovo = () => {
    params.delete('novo');
    setParams(params, { replace: true });
  };
  const trocarAba = (a: 'meu' | 'mural') => setParams(a === 'mural' ? { aba: 'mural' } : {}, { replace: true });

  const salvar = (e: React.FormEvent) => {
    e.preventDefault();
    const [trilhaId, moduloId] = modulo ? modulo.split('|') : [undefined, undefined];
    adicionarDiario({ autorId: u.id, texto: texto.trim(), trilhaId, moduloId: moduloId || undefined, tags: parseTags(tags), compartilhado: compartilhar });
    toast(`Registro salvo no diário! +${PONTOS.diario} pontos`);
    setTexto('');
    setModulo('');
    setTags('');
    setCompartilhar(false);
    fecharNovo();
  };

  const meus = diario.filter((r) => r.autorId === u.id);
  const mural = diario.filter((r) => r.compartilhado);
  const lista = aba === 'meu' ? meus : mural;

  return (
    <>
      <Cabecalho
        selo={<Selo de="diario" />}
        titulo="Diário de Aprendizado"
        subtitulo="Registre com suas palavras o que aprendeu e como vai aplicar. Registros compartilhados aparecem no mural da equipe e podem virar documentos oficiais."
        acoes={
          <button type="button" className="btn-primario" onClick={() => setParams({ ...(aba === 'mural' ? { aba: 'mural' } : {}), novo: '1' })}>
            <Plus className="h-4 w-4" aria-hidden /> Novo registro
          </button>
        }
      />

      <div className="mb-5 inline-flex rounded-lg border border-slate-200 bg-white p-1" role="tablist">
        <button type="button" role="tab" aria-selected={aba === 'meu'} onClick={() => trocarAba('meu')} className={`btn btn-sm ${aba === 'meu' ? 'bg-mare-700 text-white' : 'text-slate-600'}`}>
          <NotebookPen className="h-4 w-4" aria-hidden /> Meu diário ({meus.length})
        </button>
        <button type="button" role="tab" aria-selected={aba === 'mural'} onClick={() => trocarAba('mural')} className={`btn btn-sm ${aba === 'mural' ? 'bg-mare-700 text-white' : 'text-slate-600'}`}>
          <Users className="h-4 w-4" aria-hidden /> Mural da equipe ({mural.length})
        </button>
      </div>

      {lista.length === 0 ? (
        <EstadoVazio
          icone={aba === 'meu' ? NotebookPen : Users}
          titulo={aba === 'meu' ? 'Seu diário ainda está em branco' : 'O mural está vazio'}
          texto={aba === 'meu' ? 'Que tal registrar a primeira coisa que você aprendeu hoje? Pode ser algo pequeno.' : 'Quando alguém compartilhar um aprendizado, ele aparece aqui.'}
          acao={
            <button type="button" className="btn-primario" onClick={() => setParams({ novo: '1' })}>
              <Plus className="h-4 w-4" aria-hidden /> Escrever registro
            </button>
          }
        />
      ) : (
        <ul className="space-y-4">
          {lista.map((r) => {
            const autor = pessoa(r.autorId);
            const relacionado = nomeModulo(r);
            const meu = r.autorId === u.id;
            return (
              <li key={r.id} className="card p-5">
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  {aba === 'mural' && (
                    <>
                      <Avatar pessoa={autor} tamanho="sm" />
                      <span className="text-sm font-medium text-slate-800">{autor?.nome}</span>
                    </>
                  )}
                  <span className="text-xs text-slate-500" title={formatarData(r.data)}>
                    {tempoRelativo(r.data)}
                  </span>
                  <span className="flex-1" />
                  {r.documentoId ? (
                    <Link to={`/processos/${r.documentoId}`} className="chip border-violet-200 bg-violet-50 text-violet-800">
                      <BookOpen className="h-3 w-3" aria-hidden /> Virou documento
                    </Link>
                  ) : r.sugeridoDoc ? (
                    <span className="chip border-amber-200 bg-amber-50 text-amber-800">
                      <Sparkles className="h-3 w-3" aria-hidden /> Sugerido como documento
                    </span>
                  ) : null}
                  {aba === 'meu' &&
                    (r.compartilhado ? (
                      <span className="chip border-sky-200 bg-sky-50 text-sky-800">
                        <Globe2 className="h-3 w-3" aria-hidden /> Compartilhado
                      </span>
                    ) : (
                      <span className="chip border-slate-200 bg-slate-50 text-slate-600">
                        <Lock className="h-3 w-3" aria-hidden /> Privado
                      </span>
                    ))}
                </div>
                <p className="whitespace-pre-line text-slate-700">{r.texto}</p>
                {(relacionado || r.tags.length > 0) && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {relacionado && <span className="text-xs text-mare-700">📘 {relacionado}</span>}
                    {r.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                )}
                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                  {meu && (
                    <button
                      type="button"
                      className="btn-fantasma btn-sm"
                      onClick={() => {
                        atualizarDiario(r.id, { compartilhado: !r.compartilhado, sugeridoDoc: r.compartilhado ? false : r.sugeridoDoc });
                        toast(r.compartilhado ? 'Registro agora é privado.' : 'Registro compartilhado no mural da equipe!');
                      }}
                    >
                      {r.compartilhado ? <Lock className="h-3.5 w-3.5" aria-hidden /> : <Globe2 className="h-3.5 w-3.5" aria-hidden />}
                      {r.compartilhado ? 'Tornar privado' : 'Compartilhar com a equipe'}
                    </button>
                  )}
                  {r.compartilhado && !r.documentoId && !r.sugeridoDoc && (
                    <button
                      type="button"
                      className="btn-fantasma btn-sm"
                      onClick={() => {
                        atualizarDiario(r.id, { sugeridoDoc: true });
                        toast('Sugestão enviada aos especialistas!', 'info');
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden /> Sugerir como documento
                    </button>
                  )}
                  {r.compartilhado && !r.documentoId && podePromover(u) && (
                    <button type="button" className="btn-secundario btn-sm" onClick={() => navegar(`/processos/novo?origemDiario=${r.id}`)}>
                      <FilePlus2 className="h-3.5 w-3.5" aria-hidden /> Transformar em documento
                    </button>
                  )}
                  {meu && (
                    <button type="button" className="btn-fantasma btn-sm ml-auto text-red-600 hover:bg-red-50" onClick={() => setExcluir(r)}>
                      <Trash2 className="h-3.5 w-3.5" aria-hidden /> Excluir
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Modal aberto={novoAberto} titulo="Novo registro no diário" onFechar={fecharNovo}>
        <form onSubmit={salvar}>
          <label htmlFor="d-texto" className="label">
            O que você aprendeu e como vai aplicar? *
          </label>
          <textarea id="d-texto" required className="input min-h-[130px]" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Hoje aprendi que…" />
          <label htmlFor="d-mod" className="label mt-3">
            Trilha ou módulo relacionado
          </label>
          <select id="d-mod" className="input" value={modulo} onChange={(e) => setModulo(e.target.value)}>
            <option value="">— Nenhum —</option>
            {TRILHAS.map((t) => (
              <optgroup key={t.id} label={t.titulo}>
                <option value={`${t.id}|`}>{t.titulo} (trilha inteira)</option>
                {t.modulos.map((m) => (
                  <option key={m.id} value={`${t.id}|${m.id}`}>
                    {m.titulo}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <label htmlFor="d-tags" className="label mt-3">
            Tags (separadas por vírgula)
          </label>
          <input id="d-tags" className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="gate, vistoria" />
          <label className="mt-3 flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" className="h-4 w-4 accent-mare-700" checked={compartilhar} onChange={(e) => setCompartilhar(e.target.checked)} />
            Compartilhar com a equipe
          </label>
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" className="btn-secundario" onClick={fecharNovo}>
              Cancelar
            </button>
            <button type="submit" className="btn-primario" disabled={!texto.trim()}>
              Salvar registro
            </button>
          </div>
        </form>
      </Modal>

      <Confirmar
        aberto={!!excluir}
        titulo="Excluir registro?"
        texto="Este registro do diário será removido permanentemente. Esta ação não pode ser desfeita."
        onCancelar={() => setExcluir(null)}
        onConfirmar={() => {
          if (excluir) removerDiario(excluir.id);
          setExcluir(null);
          toast('Registro excluído.', 'info');
        }}
      />
    </>
  );
}
