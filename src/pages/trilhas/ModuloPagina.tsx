import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Lightbulb, RotateCcw, XCircle } from 'lucide-react';
import { TRILHAS } from '../../data/trilhas';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { Cabecalho, Modal } from '../../components/ui';
import Selo from '../../components/Selo';
import SeciBadge from '../../components/SeciBadge';
import NaoEncontrada from '../NaoEncontrada';
import { toast } from '../../store/toast';
import { parseTags } from '../../lib/busca';
import { formatarData } from '../../lib/datas';
import { PONTOS } from '../../lib/pontuacao';

const MINIMO = 2;

export default function ModuloPagina() {
  const { trilhaId, moduloId } = useParams();
  // A chave força a página a reiniciar o quiz ao trocar de módulo
  return <Conteudo key={moduloId} trilhaId={trilhaId} moduloId={moduloId} />;
}

function Conteudo({ trilhaId, moduloId }: { trilhaId?: string; moduloId?: string }) {
  const u = useUsuarioLogado();
  const navegar = useNavigate();
  const progresso = useDados((s) => s.progresso);
  const concluirModulo = useDados((s) => s.concluirModulo);
  const adicionarDiario = useDados((s) => s.adicionarDiario);

  const [respostas, setRespostas] = useState<(number | null)[]>([null, null, null]);
  const [verificado, setVerificado] = useState(false);
  const [reflexaoAberta, setReflexaoAberta] = useState(false);
  const [texto, setTexto] = useState('');
  const [tags, setTags] = useState('');
  const [compartilhar, setCompartilhar] = useState(false);

  const trilha = TRILHAS.find((t) => t.id === trilhaId);
  const indice = trilha?.modulos.findIndex((m) => m.id === moduloId) ?? -1;
  if (!trilha || indice < 0) return <NaoEncontrada texto="Módulo não encontrado." />;
  const modulo = trilha.modulos[indice];
  const anterior = trilha.modulos[indice - 1];
  const proximo = trilha.modulos[indice + 1];
  const registro = progresso.find((p) => p.usuarioId === u.id && p.moduloId === modulo.id);

  const acertos = modulo.quiz.filter((q, i) => respostas[i] === q.correta).length;
  const aprovado = verificado && acertos >= MINIMO;
  const todasRespondidas = respostas.every((r) => r !== null);

  const finalizar = (salvarDiario: boolean) => {
    concluirModulo(u.id, trilha.id, modulo.id, acertos);
    if (salvarDiario && texto.trim()) {
      adicionarDiario({ autorId: u.id, texto: texto.trim(), trilhaId: trilha.id, moduloId: modulo.id, tags: parseTags(tags), compartilhado: compartilhar });
    }
    setReflexaoAberta(false);
    const jaConcluido = !!registro;
    const pts = (jaConcluido ? 0 : PONTOS.modulo) + (salvarDiario && texto.trim() ? PONTOS.diario : 0);
    toast(`Módulo concluído!${pts ? ` +${pts} pontos` : ''}`);

    // Verifica se a trilha foi concluída com este módulo
    const feitos = new Set(progresso.filter((p) => p.usuarioId === u.id).map((p) => p.moduloId));
    feitos.add(modulo.id);
    const completa = trilha.modulos.every((m) => feitos.has(m.id));
    if (completa && !jaConcluido) navegar(`/trilhas/${trilha.id}/certificado`);
    else if (proximo) navegar(`/trilhas/${trilha.id}/modulo/${proximo.id}`);
    else navegar(`/trilhas/${trilha.id}`);
  };

  return (
    <>
      <Link to={`/trilhas/${trilha.id}`} className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-mare-700">
        <ArrowLeft className="h-4 w-4" aria-hidden /> {trilha.titulo}
      </Link>
      <Cabecalho
        selo={<Selo de="trilhas" />}
        titulo={modulo.titulo}
        subtitulo={`Módulo ${indice + 1} de ${trilha.modulos.length} · ${modulo.duracaoMin} min de leitura`}
      />

      {registro && (
        <div className="mb-5 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <CheckCircle2 className="h-4 w-4" aria-hidden /> Você concluiu este módulo em {formatarData(registro.concluidoEm)} com {registro.acertos}/{modulo.quiz.length} acertos. Pode revisar e refazer o quiz quando quiser.
        </div>
      )}

      <article className="card mb-6 p-6">
        <div className="mb-4 flex items-center gap-2 text-xs text-slate-500">
          <Clock className="h-3.5 w-3.5" aria-hidden /> Leitura de {modulo.duracaoMin} minutos
        </div>
        <div className="space-y-4 leading-relaxed text-slate-700">
          {modulo.conteudo.map((par, i) => (
            <p key={i}>{par}</p>
          ))}
        </div>
      </article>

      {/* Quiz */}
      <section className="card mb-6 p-6" aria-labelledby="t-quiz">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id="t-quiz" className="text-lg font-semibold text-slate-900">
            Quiz do módulo
          </h2>
          <span className="text-xs text-slate-500">Mínimo de {MINIMO} acertos em {modulo.quiz.length} para aprovar</span>
        </div>
        <div className="space-y-6">
          {modulo.quiz.map((q, qi) => (
            <fieldset key={qi}>
              <legend className="mb-2 font-medium text-slate-800">
                {qi + 1}. {q.pergunta}
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.opcoes.map((op, oi) => {
                  const marcada = respostas[qi] === oi;
                  const certa = q.correta === oi;
                  let estilo = marcada ? 'border-mare-500 bg-mare-50' : 'border-slate-200 hover:border-mare-300';
                  if (verificado && certa) estilo = 'border-emerald-500 bg-emerald-50';
                  else if (verificado && marcada && !certa) estilo = 'border-red-400 bg-red-50';
                  return (
                    <label key={oi} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${estilo} ${verificado ? 'cursor-default' : ''}`}>
                      <input
                        type="radio"
                        name={`q${qi}`}
                        className="accent-mare-700"
                        checked={marcada}
                        disabled={verificado}
                        onChange={() => setRespostas((r) => r.map((v, i) => (i === qi ? oi : v)))}
                      />
                      <span className="flex-1">{op}</span>
                      {verificado && certa && <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-label="Resposta correta" />}
                      {verificado && marcada && !certa && <XCircle className="h-4 w-4 text-red-500" aria-label="Resposta incorreta" />}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
          {!verificado ? (
            <button type="button" className="btn-primario" disabled={!todasRespondidas} onClick={() => setVerificado(true)}>
              Verificar respostas
            </button>
          ) : (
            <>
              <p role="status" className={`flex items-center gap-2 font-medium ${aprovado ? 'text-emerald-700' : 'text-red-600'}`}>
                {aprovado ? <CheckCircle2 className="h-5 w-5" aria-hidden /> : <XCircle className="h-5 w-5" aria-hidden />}
                {acertos}/{modulo.quiz.length} acertos — {aprovado ? 'aprovado!' : 'ainda não foi desta vez.'}
              </p>
              <button
                type="button"
                className="btn-secundario btn-sm"
                onClick={() => {
                  setVerificado(false);
                  setRespostas([null, null, null]);
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Refazer
              </button>
            </>
          )}
          <div className="flex-1" />
          <button type="button" className="btn-destaque" disabled={!aprovado} onClick={() => setReflexaoAberta(true)} title={aprovado ? '' : 'Seja aprovado no quiz para concluir'}>
            <CheckCircle2 className="h-4 w-4" aria-hidden /> Concluir módulo
          </button>
        </div>
      </section>

      <nav className="flex justify-between gap-3" aria-label="Navegação entre módulos">
        {anterior ? (
          <Link to={`/trilhas/${trilha.id}/modulo/${anterior.id}`} className="btn-fantasma">
            <ArrowLeft className="h-4 w-4" aria-hidden /> {anterior.titulo}
          </Link>
        ) : (
          <span />
        )}
        {proximo && (
          <Link to={`/trilhas/${trilha.id}/modulo/${proximo.id}`} className="btn-fantasma">
            {proximo.titulo} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </nav>

      <Modal aberto={reflexaoAberta} titulo="Antes de concluir…" onFechar={() => setReflexaoAberta(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            finalizar(true);
          }}
        >
          <div className="mb-4">
            <SeciBadge etapas={['I', 'E']} conceito="Reflexão sobre a prática" explicacao="Ao escrever como vai aplicar o que aprendeu, você fecha o ciclo: o conhecimento internalizado volta a ser externalizado no Diário." />
          </div>
          <label htmlFor="reflexao" className="label flex items-center gap-2 text-base">
            <Lightbulb className="h-4 w-4 text-destaque-500" aria-hidden /> O que você aprendeu e como vai aplicar?
          </label>
          <textarea
            id="reflexao"
            className="input min-h-[120px]"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Ex.: Aprendi que… Na próxima vez que… vou…"
          />
          <label htmlFor="tags-ref" className="label mt-3">
            Tags (separadas por vírgula)
          </label>
          <input id="tags-ref" className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="segurança, pátio" />
          <label className="mt-3 flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" className="h-4 w-4 accent-mare-700" checked={compartilhar} onChange={(e) => setCompartilhar(e.target.checked)} />
            Compartilhar com a equipe (aparece no mural público)
          </label>
          <p className="mt-3 text-xs text-slate-500">
            A resposta vai para o seu Diário de Aprendizado (+{PONTOS.diario} pontos). Concluir o módulo vale +{PONTOS.modulo} pontos.
          </p>
          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" className="btn-fantasma" onClick={() => finalizar(false)}>
              Pular e concluir
            </button>
            <button type="submit" className="btn-primario" disabled={!texto.trim()}>
              Salvar no diário e concluir
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
