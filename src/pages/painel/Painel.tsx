import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bar, BarChart, CartesianGrid, Cell, LabelList, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { AlertTriangle, BarChart3, Clock, FilePlus2, GraduationCap, Lock, MessageCircleQuestion, ShieldAlert, ThumbsUp } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useTodosDados } from '../../store/hooks';
import { podeVerPainel } from '../../lib/permissoes';
import {
  documentosMaisUteis,
  documentosUltimos30Dias,
  funilSeci,
  lacunasDeConhecimento,
  perguntasSemResposta,
  progressoOnboarding,
  riscoPerdaConhecimento,
  tempoMedioPrimeiraResposta,
} from '../../lib/indicadores';
import { SECI } from '../../lib/seci';
import { Cabecalho, EstadoVazio, Indicador } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';

const EIXO = { fontSize: 12, fill: '#64748b' };
const TOOLTIP = { contentStyle: { borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13 }, cursor: { fill: '#f1f5f9' } };
const COR_PERGUNTAS = SECI.S.cor; // perguntas = socialização
const COR_DOCUMENTOS = SECI.C.cor; // documentos = combinação

function formatarHoras(h: number | null) {
  if (h === null) return '—';
  if (h < 1) return `${Math.round(h * 60)} min`;
  if (h < 48) return `${h.toFixed(1).replace('.', ',')} h`;
  return `${(h / 24).toFixed(1).replace('.', ',')} dias`;
}

export default function Painel() {
  const u = useUsuarioLogado();
  const dados = useTodosDados();
  const [todosRiscos, setTodosRiscos] = useState(false);

  if (!podeVerPainel(u))
    return (
      <EstadoVazio
        icone={Lock}
        titulo="Painel exclusivo para gestores"
        texto="Os indicadores de Gestão do Conhecimento ficam disponíveis apenas para o perfil Gestor. Use o botão “Trocar perfil” para entrar como Helena Rocha ou Ricardo Teixeira."
        acao={
          <Link to="/inicio" className="btn-primario">
            Voltar ao início
          </Link>
        }
      />
    );

  const funil = funilSeci(dados).map((e) => ({ ...e, rotulo: `${e.nome}` }));
  const novos = dados.colaboradores.filter((c) => c.perfil === 'novo');
  const onboarding = novos.map((c) => ({ nome: c.nome.split(' ')[0] + ' ' + c.nome.split(' ').slice(-1)[0], percentual: progressoOnboarding(dados, c).percentual, area: c.area }));
  const mediaOnb = onboarding.length ? Math.round(onboarding.reduce((a, o) => a + o.percentual, 0) / onboarding.length) : 0;
  const docsMes = documentosUltimos30Dias(dados);
  const semResposta = perguntasSemResposta(dados);
  const tempo = tempoMedioPrimeiraResposta(dados);
  const uteis = documentosMaisUteis(dados);
  const lacunas = lacunasDeConhecimento(dados);
  const riscos = riscoPerdaConhecimento(dados);

  return (
    <>
      <Cabecalho
        selo={<Selo de="painel" />}
        titulo="Painel de Gestão do Conhecimento"
        subtitulo="Indicadores calculados em tempo real a partir do que acontece no Integra. Use-os para decidir o que documentar, quem precisa de apoio e onde há risco de perder conhecimento."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Indicador icone={GraduationCap} rotulo="Onboarding médio" valor={`${mediaOnb}%`} detalhe={`${novos.length} colaboradores em integração`} />
        <Indicador icone={FilePlus2} rotulo="Documentos no mês" valor={docsMes.length} detalhe="criados nos últimos 30 dias" cor="text-sky-700 bg-sky-50" />
        <Indicador icone={MessageCircleQuestion} rotulo="Perguntas sem resposta" valor={semResposta.length} detalhe={`de ${dados.perguntas.length} perguntas no fórum`} cor="text-orange-700 bg-orange-50" />
        <Indicador icone={Clock} rotulo="1ª resposta (média)" valor={formatarHoras(tempo)} detalhe="tempo até a primeira resposta" cor="text-violet-700 bg-violet-50" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Funil SECI */}
        <section className="card p-5 lg:col-span-2" aria-labelledby="t-funil">
          <h2 id="t-funil" className="flex items-center gap-2 font-semibold text-slate-900">
            <BarChart3 className="h-4 w-4 text-mare-600" aria-hidden /> Funil SECI — a espiral do conhecimento na Maré
          </h2>
          <p className="mb-4 text-sm text-slate-500">Quantidade de itens em cada etapa: interações → registros → documentos → aprendizado aplicado.</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funil} layout="vertical" margin={{ top: 0, right: 48, bottom: 0, left: 8 }} barCategoryGap={10}>
                <CartesianGrid horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" tick={EIXO} axisLine={false} tickLine={false} allowDecimals={false} />
                <YAxis type="category" dataKey="rotulo" tick={{ ...EIXO, fill: '#334155', fontWeight: 600 }} width={118} axisLine={false} tickLine={false} />
                <Tooltip {...TOOLTIP} formatter={(v: number, _n, item) => [`${v} itens (${(item.payload as { descricao: string }).descricao})`, 'Total']} />
                <Bar dataKey="valor" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                  {funil.map((e) => (
                    <Cell key={e.etapa} fill={SECI[e.etapa].cor} />
                  ))}
                  <LabelList dataKey="valor" position="right" style={{ fontSize: 13, fontWeight: 700, fill: '#334155' }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {funil.map((e) => (
              <div key={e.etapa} className={`rounded-lg border p-3 ${SECI[e.etapa].classes}`}>
                <dt className="text-xs font-semibold uppercase">
                  {e.nome} · {SECI[e.etapa].conversao}
                </dt>
                <dd className="text-sm">{e.descricao}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Onboarding por colaborador */}
        <section className="card p-5" aria-labelledby="t-onb">
          <h2 id="t-onb" className="font-semibold text-slate-900">
            Onboarding concluído por colaborador
          </h2>
          <p className="mb-4 text-sm text-slate-500">Checklist da 1ª semana + módulos das trilhas designadas.</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={onboarding} layout="vertical" margin={{ top: 0, right: 44, bottom: 0, left: 8 }} barCategoryGap={14}>
                <CartesianGrid horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" domain={[0, 100]} tick={EIXO} axisLine={false} tickLine={false} unit="%" />
                <YAxis type="category" dataKey="nome" tick={{ ...EIXO, fill: '#334155' }} width={110} axisLine={false} tickLine={false} />
                <Tooltip {...TOOLTIP} formatter={(v: number) => [`${v}%`, 'Onboarding']} />
                <Bar dataKey="percentual" fill="#227778" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                  <LabelList dataKey="percentual" position="right" formatter={(v: number) => `${v}%`} style={{ fontSize: 12, fontWeight: 600, fill: '#334155' }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Documentos mais úteis */}
        <section className="card p-5" aria-labelledby="t-uteis">
          <h2 id="t-uteis" className="font-semibold text-slate-900">
            Documentos mais úteis
          </h2>
          <p className="mb-4 text-sm text-slate-500">Saldo de avaliações 👍 − 👎 na Base de Processos.</p>
          <ol className="space-y-2">
            {uteis.map(({ doc, saldo }, i) => (
              <li key={doc.id}>
                <Link to={`/processos/${doc.id}`} className="flex items-center gap-3 rounded-lg border border-slate-100 p-2.5 text-sm hover:border-mare-300">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate font-medium text-slate-800">{doc.titulo}</span>
                  <span className="flex items-center gap-1 text-slate-600">
                    <ThumbsUp className="h-3.5 w-3.5" aria-hidden /> {saldo > 0 ? `+${saldo}` : saldo}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Lacunas */}
        <section className="card p-5 lg:col-span-2" aria-labelledby="t-lacunas">
          <h2 id="t-lacunas" className="flex items-center gap-2 font-semibold text-slate-900">
            <AlertTriangle className="h-4 w-4 text-orange-600" aria-hidden /> Lacunas de conhecimento — temas que precisam ser documentados
          </h2>
          <p className="mb-4 text-sm text-slate-500">Tags com muitas perguntas no fórum e poucos documentos na base.</p>
          {lacunas.length === 0 ? (
            <p className="text-sm text-slate-500">Nenhuma lacuna relevante: todos os temas recorrentes estão documentados. 🎉</p>
          ) : (
            <div className="grid gap-5 lg:grid-cols-5">
              <div className="h-64 lg:col-span-3">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={lacunas.slice(0, 7)} margin={{ top: 8, right: 8, bottom: 0, left: -20 }} barGap={2}>
                    <CartesianGrid vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="tag" tick={EIXO} axisLine={false} tickLine={false} interval={0} />
                    <YAxis tick={EIXO} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip {...TOOLTIP} />
                    <Legend wrapperStyle={{ fontSize: 12, color: '#334155' }} iconType="circle" />
                    <Bar dataKey="perguntas" name="Perguntas" fill={COR_PERGUNTAS} radius={[4, 4, 0, 0]} isAnimationActive={false} />
                    <Bar dataKey="documentos" name="Documentos" fill={COR_DOCUMENTOS} radius={[4, 4, 0, 0]} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <ul className="space-y-2 lg:col-span-2">
                {lacunas.slice(0, 5).map((l) => (
                  <li key={l.tag} className="flex items-center gap-3 rounded-lg border border-orange-100 bg-orange-50/50 p-3 text-sm">
                    <span className="flex-1">
                      <span className="block font-semibold text-slate-800">#{l.tag}</span>
                      <span className="text-xs text-slate-600">
                        {l.perguntas} perguntas · {l.documentos} documento{l.documentos === 1 ? '' : 's'}
                        {l.semResposta ? ` · ${l.semResposta} sem resposta` : ''}
                      </span>
                    </span>
                    <Link to="/processos/novo" className="btn-secundario btn-sm">
                      Documentar
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Risco */}
        <section className="card p-5 lg:col-span-2" aria-labelledby="t-risco">
          <h2 id="t-risco" className="flex items-center gap-2 font-semibold text-slate-900">
            <ShieldAlert className="h-4 w-4 text-red-600" aria-hidden /> Risco de perda de conhecimento
          </h2>
          <p className="mb-4 text-sm text-slate-500">
            Competências que só uma pessoa domina. Se ela sair da empresa, o conhecimento sai junto. Priorize mentorias e documentação para os itens sem documentos.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500">
                  <th className="py-2 pr-3 font-semibold">Competência</th>
                  <th className="py-2 pr-3 font-semibold">Única pessoa que domina</th>
                  <th className="py-2 pr-3 font-semibold">Documentos relacionados</th>
                  <th className="py-2 font-semibold">Risco</th>
                </tr>
              </thead>
              <tbody>
                {(todosRiscos ? riscos : riscos.slice(0, 10)).map((r) => {
                  const alto = r.documentos === 0;
                  return (
                    <tr key={r.competencia} className="border-b border-slate-100">
                      <td className="py-2 pr-3 font-medium text-slate-800">{r.competencia}</td>
                      <td className="py-2 pr-3">
                        <Link to={`/especialistas/${r.pessoa.id}`} className="flex items-center gap-2 hover:text-mare-700">
                          <Avatar pessoa={r.pessoa} tamanho="xs" /> {r.pessoa.nome}
                        </Link>
                      </td>
                      <td className="py-2 pr-3 text-slate-600">{r.documentos}</td>
                      <td className="py-2">
                        <span className={`chip ${alto ? 'border-red-200 bg-red-50 text-red-700' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
                          <AlertTriangle className="h-3 w-3" aria-hidden /> {alto ? 'Alto' : 'Moderado'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {riscos.length > 10 && (
            <button type="button" className="btn-fantasma btn-sm mt-3" onClick={() => setTodosRiscos(!todosRiscos)}>
              {todosRiscos ? 'Mostrar só as 10 mais críticas' : `Ver todas as ${riscos.length} competências em risco`}
            </button>
          )}
        </section>
      </div>
    </>
  );
}
