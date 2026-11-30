import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  GraduationCap,
  Handshake,
  MessageCircleQuestion,
  NotebookPen,
  Trophy,
  UserRound,
} from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { usePessoa, useTodosDados } from '../../store/hooks';
import { progressoOnboarding, progressoTrilha, proximoModulo, trilhasDoUsuario } from '../../lib/indicadores';
import { pontos } from '../../lib/pontuacao';
import { BarraProgresso, Cabecalho, Indicador } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';
import { tempoRelativo } from '../../lib/datas';
import type { Colaborador } from '../../types';

function saudacao() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}

export default function Inicio() {
  const u = useUsuarioLogado();
  return u.perfil === 'novo' ? <InicioNovo u={u} /> : <InicioEspecialista u={u} />;
}

function InicioNovo({ u }: { u: Colaborador }) {
  const dados = useTodosDados();
  const alternar = useDados((s) => s.alternarChecklist);
  const pessoa = usePessoa();
  const onb = progressoOnboarding(dados, u);
  const proximo = proximoModulo(dados, u);
  const feitos = dados.checklistFeito[u.id] ?? [];
  const mentor = pessoa(u.mentorId);
  const minhasAbertas = dados.perguntas.filter((p) => p.autorId === u.id && !p.aceitaId);
  const trilhas = trilhasDoUsuario(u);

  return (
    <>
      <Cabecalho
        selo={<Selo de="inicio" />}
        titulo={`${saudacao()}, ${u.nome.split(' ')[0]}! 👋`}
        subtitulo="Este é o seu painel de integração. Acompanhe seu progresso, siga a próxima etapa recomendada e conclua o checklist da primeira semana."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Progresso geral */}
        <section className="card flex flex-col p-5 lg:col-span-2" aria-labelledby="t-progresso">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative mx-auto h-32 w-32 shrink-0 sm:mx-0">
              <svg viewBox="0 0 36 36" className="h-32 w-32 -rotate-90" aria-hidden>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3.2" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#227778" strokeWidth="3.2" strokeLinecap="round" strokeDasharray={`${onb.percentual} 100`} />
              </svg>
              <span className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-900">{onb.percentual}%</span>
                <span className="text-[11px] text-slate-500">concluído</span>
              </span>
            </div>
            <div className="flex-1">
              <h2 id="t-progresso" className="font-semibold text-slate-900">
                Progresso do onboarding
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {onb.modulosFeitos} de {onb.modulosTotal} módulos das suas trilhas e {onb.checklistFeitos} de {onb.checklistTotal} itens do checklist.
              </p>
              {proximo ? (
                <Link
                  to={`/trilhas/${proximo.trilha.id}/modulo/${proximo.modulo.id}`}
                  className="mt-4 flex items-center gap-3 rounded-lg border border-mare-200 bg-mare-50 p-3 transition hover:border-mare-400"
                >
                  <GraduationCap className="h-8 w-8 shrink-0 text-mare-700" aria-hidden />
                  <span className="flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-mare-700">Próxima etapa recomendada</span>
                    <span className="block font-medium text-slate-900">{proximo.modulo.titulo}</span>
                    <span className="block text-xs text-slate-500">
                      {proximo.trilha.titulo} · {proximo.modulo.duracaoMin} min
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 text-mare-700" aria-hidden />
                </Link>
              ) : (
                <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">🎉 Você concluiu todas as trilhas designadas. Parabéns!</p>
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {trilhas.map((t) => {
              const p = progressoTrilha(dados, u.id, t);
              return (
                <Link key={t.id} to={`/trilhas/${t.id}`} className="rounded-lg border border-slate-200 p-3 transition hover:border-mare-300">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-800">{t.titulo}</span>
                    <span className="text-slate-500">
                      {p.concluidos}/{p.total}
                    </span>
                  </div>
                  <BarraProgresso valor={p.percentual} cor={p.completa ? 'bg-emerald-600' : 'bg-mare-600'} rotulo={`Progresso em ${t.titulo}`} />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Mentor */}
        <section className="card flex flex-col p-5" aria-labelledby="t-mentor">
          <h2 id="t-mentor" className="flex items-center gap-2 font-semibold text-slate-900">
            <UserRound className="h-4 w-4 text-mare-600" aria-hidden /> Seu mentor designado
          </h2>
          {mentor ? (
            <>
              <div className="mt-4 flex items-center gap-3">
                <Avatar pessoa={mentor} tamanho="lg" />
                <div>
                  <p className="font-semibold text-slate-900">{mentor.nome}</p>
                  <p className="text-sm text-slate-600">{mentor.cargo}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600">{mentor.bio}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {mentor.competencias.slice(0, 3).map((c) => (
                  <span key={c} className="chip border-slate-200 bg-slate-50 text-slate-600">
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-4">
                <Link to={`/especialistas/${mentor.id}`} className="btn-secundario w-full">
                  <Handshake className="h-4 w-4" aria-hidden /> Ver perfil e pedir mentoria
                </Link>
              </div>
            </>
          ) : (
            <p className="mt-3 text-sm text-slate-500">Nenhum mentor designado ainda.</p>
          )}
        </section>

        {/* Checklist */}
        <section className="card p-5 lg:col-span-2" aria-labelledby="t-check">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="t-check" className="font-semibold text-slate-900">
              Checklist da primeira semana
            </h2>
            <span className="text-sm text-slate-500">
              {onb.checklistFeitos}/{onb.checklistTotal}
            </span>
          </div>
          <ul className="divide-y divide-slate-100">
            {dados.checklist.map((item) => {
              const ok = feitos.includes(item.id);
              return (
                <li key={item.id}>
                  <label className="flex cursor-pointer items-start gap-3 py-2.5">
                    <input type="checkbox" className="peer sr-only" checked={ok} onChange={() => alternar(u.id, item.id)} />
                    <span className="mt-0.5 rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-mare-500">
                      {ok ? <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden /> : <Circle className="h-5 w-5 text-slate-300" aria-hidden />}
                    </span>
                    <span>
                      <span className={`block text-sm font-medium ${ok ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{item.titulo}</span>
                      <span className="block text-xs text-slate-500">{item.descricao}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Resumo */}
        <section className="space-y-4" aria-label="Resumo">
          <Indicador icone={GraduationCap} rotulo="Trilhas em andamento" valor={trilhas.filter((t) => !progressoTrilha(dados, u.id, t).completa).length} detalhe={`${trilhas.length} trilhas designadas`} />
          <Indicador icone={MessageCircleQuestion} rotulo="Minhas perguntas abertas" valor={minhasAbertas.length} detalhe="sem resposta aceita" cor="text-orange-700 bg-orange-50" />
          <Indicador icone={Trophy} rotulo="Meus pontos" valor={pontos(dados, u.id)} detalhe="veja suas medalhas em Conquistas" cor="text-amber-700 bg-amber-50" />
          <div className="grid grid-cols-2 gap-2">
            <Link to="/forum?nova=1" className="btn-primario">
              <MessageCircleQuestion className="h-4 w-4" aria-hidden /> Perguntar
            </Link>
            <Link to="/diario?novo=1" className="btn-secundario">
              <NotebookPen className="h-4 w-4" aria-hidden /> Diário
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

function InicioEspecialista({ u }: { u: Colaborador }) {
  const dados = useTodosDados();
  const pessoa = usePessoa();
  const semResposta = dados.perguntas.filter((p) => p.respostas.length === 0);
  const paraPromover = dados.perguntas.filter((p) => p.aceitaId && !p.documentoId);
  const pedidos = dados.mentorias.filter((m) => m.especialistaId === u.id && m.status === 'pendente');
  const sugeridos = dados.diario.filter((r) => r.compartilhado && r.sugeridoDoc && !r.documentoId);
  const meusDocs = dados.documentos.filter((d) => d.autorId === u.id);

  return (
    <>
      <Cabecalho
        titulo={`${saudacao()}, ${u.nome.split(' ')[0]}! 👋`}
        subtitulo={`Como ${u.perfil === 'gestor' ? 'gestor(a)' : 'especialista'}, seu conhecimento é o que move a integração dos novos colegas. Veja onde você pode ajudar hoje.`}
        acoes={
          u.perfil === 'gestor' ? (
            <Link to="/painel" className="btn-primario">
              Abrir Painel de GC <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          ) : undefined
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Indicador icone={MessageCircleQuestion} rotulo="Perguntas sem resposta" valor={semResposta.length} cor="text-orange-700 bg-orange-50" />
        <Indicador icone={Handshake} rotulo="Mentorias pendentes" valor={pedidos.length} cor="text-orange-700 bg-orange-50" />
        <Indicador icone={FileText} rotulo="Prontas para documentar" valor={paraPromover.length + sugeridos.length} detalhe="respostas aceitas e sugestões" cor="text-violet-700 bg-violet-50" />
        <Indicador icone={Trophy} rotulo="Meus pontos" valor={pontos(dados, u.id)} detalhe={`${meusDocs.length} documentos escritos`} cor="text-amber-700 bg-amber-50" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-900">
            <MessageCircleQuestion className="h-4 w-4 text-orange-600" aria-hidden /> Perguntas aguardando um especialista
          </h2>
          {semResposta.length === 0 ? (
            <p className="text-sm text-slate-500">Nenhuma pergunta sem resposta. 🎉</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {semResposta.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <Link to={`/forum/${p.id}`} className="flex items-center gap-3 py-2.5 hover:text-mare-700">
                    <Avatar pessoa={pessoa(p.autorId)} tamanho="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{p.titulo}</span>
                      <span className="block text-xs text-slate-500">
                        {p.area} · {tempoRelativo(p.criadaEm)}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-300" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-5">
          <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-900">
            <BookOpen className="h-4 w-4 text-violet-600" aria-hidden /> Conhecimento pronto para virar documento
          </h2>
          {paraPromover.length + sugeridos.length === 0 ? (
            <p className="text-sm text-slate-500">Nada pendente por aqui.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {paraPromover.map((p) => (
                <li key={p.id}>
                  <Link to={`/forum/${p.id}`} className="flex items-center gap-3 py-2.5 hover:text-mare-700">
                    <MessageCircleQuestion className="h-5 w-5 shrink-0 text-violet-500" aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{p.titulo}</span>
                      <span className="block text-xs text-slate-500">Resposta aceita no fórum</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-300" aria-hidden />
                  </Link>
                </li>
              ))}
              {sugeridos.map((r) => (
                <li key={r.id}>
                  <Link to="/diario?aba=mural" className="flex items-center gap-3 py-2.5 hover:text-mare-700">
                    <NotebookPen className="h-5 w-5 shrink-0 text-violet-500" aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{r.texto}</span>
                      <span className="block text-xs text-slate-500">Diário de {pessoa(r.autorId)?.nome} · sugerido como documento</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-300" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-5 lg:col-span-2">
          <h2 className="mb-3 flex items-center gap-2 font-semibold text-slate-900">
            <Handshake className="h-4 w-4 text-orange-600" aria-hidden /> Pedidos de mentoria para você
          </h2>
          {pedidos.length === 0 ? (
            <p className="text-sm text-slate-500">Nenhum pedido pendente.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {pedidos.map((m) => (
                <li key={m.id} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
                  <Avatar pessoa={pessoa(m.solicitanteId)} tamanho="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{m.tema}</span>
                    <span className="block text-xs text-slate-500">{pessoa(m.solicitanteId)?.nome}</span>
                  </span>
                  <Link to="/mentorias" className="btn-secundario btn-sm">
                    Responder
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
