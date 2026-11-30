import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, Calendar, CheckCircle2, FileText, Handshake, MessageSquare, Trophy } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useTodosDados } from '../../store/hooks';
import { Cabecalho, Indicador } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';
import SolicitarMentoria from '../../components/SolicitarMentoria';
import NaoEncontrada from '../NaoEncontrada';
import { formatarData, tempoDeCasa } from '../../lib/datas';
import { NOME_PERFIL } from '../../lib/permissoes';
import { medalhas, pontos } from '../../lib/pontuacao';

export default function PerfilPessoa() {
  const { pessoaId } = useParams();
  const u = useUsuarioLogado();
  const dados = useTodosDados();
  const [mentoria, setMentoria] = useState(false);

  const c = dados.colaboradores.find((x) => x.id === pessoaId);
  if (!c) return <NaoEncontrada texto="Pessoa não encontrada." />;

  const docs = dados.documentos.filter((d) => d.autorId === c.id);
  const respondidas = dados.perguntas.filter((p) => p.respostas.some((r) => r.autorId === c.id));
  const aceitas = dados.perguntas.filter((p) => p.respostas.some((r) => r.autorId === c.id && r.id === p.aceitaId)).length;
  const mentoriasDadas = dados.mentorias.filter((m) => m.especialistaId === c.id && m.status === 'aceita').length;
  const conquistadas = medalhas(dados, c.id).filter((m) => m.conquistada);

  return (
    <>
      <Link to="/especialistas" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-mare-700">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Quem sabe o quê
      </Link>
      <Cabecalho selo={<Selo de="especialistas" />} titulo="Perfil" />

      <section className="card mb-5 flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
        <Avatar pessoa={c} tamanho="xl" />
        <div className="flex-1">
          <h2 className="text-xl font-bold text-slate-900">{c.nome}</h2>
          <p className="text-slate-600">{c.cargo}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <Briefcase className="h-4 w-4" aria-hidden /> {c.area} · {NOME_PERFIL[c.perfil]}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" aria-hidden /> {tempoDeCasa(c.admissao)} de casa (desde {formatarData(c.admissao)})
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-700">{c.bio}</p>
          {conquistadas.length > 0 && (
            <p className="mt-3 flex flex-wrap gap-1">
              {conquistadas.map((m) => (
                <span key={m.id} className="chip border-amber-200 bg-amber-50 text-amber-900" title={m.descricao}>
                  {m.emoji} {m.nome}
                </span>
              ))}
            </p>
          )}
        </div>
        {c.id !== u.id && c.perfil !== 'novo' && (
          <button type="button" className="btn-primario self-start" onClick={() => setMentoria(true)}>
            <Handshake className="h-4 w-4" aria-hidden /> Solicitar mentoria
          </button>
        )}
      </section>

      <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Indicador icone={FileText} rotulo="Documentos escritos" valor={docs.length} cor="text-sky-700 bg-sky-50" />
        <Indicador icone={MessageSquare} rotulo="Perguntas respondidas" valor={respondidas.length} detalhe={`${aceitas} respostas aceitas`} cor="text-violet-700 bg-violet-50" />
        <Indicador icone={Handshake} rotulo="Mentorias realizadas" valor={mentoriasDadas} cor="text-orange-700 bg-orange-50" />
        <Indicador icone={Trophy} rotulo="Pontos" valor={pontos(dados, c.id)} cor="text-amber-700 bg-amber-50" />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="card p-5">
          <h3 className="mb-3 font-semibold text-slate-900">Competências</h3>
          <ul className="space-y-2">
            {c.competencias.map((comp) => {
              const outros = dados.colaboradores.filter((x) => x.id !== c.id && x.perfil !== 'novo' && x.competencias.includes(comp));
              return (
                <li key={comp} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm">
                  <span className="font-medium text-slate-800">{comp}</span>
                  {c.perfil !== 'novo' &&
                    (outros.length === 0 ? (
                      <span className="chip border-red-200 bg-red-50 text-red-700">só {c.nome.split(' ')[0]}</span>
                    ) : (
                      <span className="text-xs text-slate-500">+{outros.length} pessoa{outros.length > 1 ? 's' : ''}</span>
                    ))}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card p-5">
          <h3 className="mb-3 font-semibold text-slate-900">Documentos escritos</h3>
          {docs.length === 0 ? (
            <p className="text-sm text-slate-500">Nenhum documento ainda.</p>
          ) : (
            <ul className="space-y-2">
              {docs.map((d) => (
                <li key={d.id}>
                  <Link to={`/processos/${d.id}`} className="flex items-start gap-2 text-sm hover:text-mare-700">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden />
                    <span>{d.titulo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-5">
          <h3 className="mb-3 font-semibold text-slate-900">Perguntas respondidas</h3>
          {respondidas.length === 0 ? (
            <p className="text-sm text-slate-500">Nenhuma resposta ainda.</p>
          ) : (
            <ul className="space-y-2">
              {respondidas.map((p) => (
                <li key={p.id}>
                  <Link to={`/forum/${p.id}`} className="flex items-start gap-2 text-sm hover:text-mare-700">
                    {p.respostas.some((r) => r.autorId === c.id && r.id === p.aceitaId) ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-label="Resposta aceita" />
                    ) : (
                      <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" aria-hidden />
                    )}
                    <span>{p.titulo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {mentoria && <SolicitarMentoria especialista={c} aberto onFechar={() => setMentoria(false)} />}
    </>
  );
}
