import { Link } from 'react-router-dom';
import { Medal, Trophy } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useTodosDados } from '../../store/hooks';
import { detalhePontos, estatisticas, medalhas, PONTOS, rankingAreas, rankingPessoas } from '../../lib/pontuacao';
import { Cabecalho } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';

const REGRAS = [
  { acao: 'Responder uma pergunta', pts: PONTOS.resposta },
  { acao: 'Ter a resposta aceita', pts: PONTOS.aceita },
  { acao: 'Criar um documento', pts: PONTOS.documento },
  { acao: 'Concluir um módulo', pts: PONTOS.modulo },
  { acao: 'Registrar no diário', pts: PONTOS.diario },
];

export default function Conquistas() {
  const u = useUsuarioLogado();
  const dados = useTodosDados();
  const detalhe = detalhePontos(estatisticas(dados, u.id));
  const total = detalhe.reduce((a, l) => a + l.pontos, 0);
  const minhas = medalhas(dados, u.id);
  const pessoas = rankingPessoas(dados);
  const areas = rankingAreas(dados);
  const maxArea = Math.max(1, ...areas.map((a) => a.pontos));
  const posicao = pessoas.findIndex((p) => p.colaborador.id === u.id) + 1;

  return (
    <>
      <Cabecalho
        selo={<Selo de="conquistas" />}
        titulo="Conquistas"
        subtitulo="Gamificação leve para reconhecer quem compartilha conhecimento. Os pontos são calculados a partir das suas ações reais no Integra."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="card bg-gradient-to-br from-mare-700 to-mare-900 p-6 text-white" aria-labelledby="t-pts">
          <h2 id="t-pts" className="flex items-center gap-2 text-sm font-medium text-mare-100">
            <Trophy className="h-4 w-4" aria-hidden /> Seus pontos
          </h2>
          <p className="mt-2 text-5xl font-bold">{total}</p>
          <p className="text-sm text-mare-200">
            {posicao}º lugar entre {pessoas.length} colaboradores
          </p>
          <ul className="mt-5 space-y-1.5 border-t border-white/15 pt-4 text-sm">
            {detalhe.map((l) => (
              <li key={l.acao} className="flex justify-between">
                <span className="text-mare-100">
                  {l.acao} <span className="text-mare-300">({l.qtd} × {l.unit})</span>
                </span>
                <span className="font-semibold">{l.pontos}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5 lg:col-span-2" aria-labelledby="t-med">
          <h2 id="t-med" className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
            <Medal className="h-4 w-4 text-amber-500" aria-hidden /> Medalhas ({minhas.filter((m) => m.conquistada).length}/{minhas.length})
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {minhas.map((m) => (
              <li
                key={m.id}
                className={`flex flex-col items-center rounded-xl border p-3 text-center ${m.conquistada ? 'border-amber-200 bg-amber-50' : 'border-dashed border-slate-200 bg-slate-50 opacity-60 grayscale'}`}
              >
                <span className="text-3xl" aria-hidden>
                  {m.emoji}
                </span>
                <span className="mt-1 text-sm font-semibold text-slate-800">{m.nome}</span>
                <span className="text-[11px] leading-tight text-slate-500">{m.descricao}</span>
                <span className="sr-only">{m.conquistada ? 'Conquistada' : 'Ainda não conquistada'}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-lg bg-slate-50 p-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Como ganhar pontos</p>
            <ul className="flex flex-wrap gap-2 text-sm">
              {REGRAS.map((r) => (
                <li key={r.acao} className="chip border-slate-200 bg-white text-slate-700">
                  {r.acao} <strong className="text-mare-700">+{r.pts}</strong>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="card p-5 lg:col-span-2" aria-labelledby="t-rank">
          <h2 id="t-rank" className="mb-3 font-semibold text-slate-900">
            Ranking de colaboradores
          </h2>
          <ol className="divide-y divide-slate-100">
            {pessoas.map((p, i) => (
              <li key={p.colaborador.id} className={`flex items-center gap-3 py-2 ${p.colaborador.id === u.id ? 'rounded-lg bg-mare-50 px-2' : ''}`}>
                <span className={`w-6 text-center text-sm font-bold ${i < 3 ? 'text-amber-600' : 'text-slate-400'}`}>{i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span>
                <Avatar pessoa={p.colaborador} tamanho="sm" />
                <Link to={`/especialistas/${p.colaborador.id}`} className="min-w-0 flex-1 hover:text-mare-700">
                  <span className="block truncate text-sm font-medium">{p.colaborador.nome}</span>
                  <span className="block text-xs text-slate-500">{p.colaborador.area}</span>
                </Link>
                <span className="text-sm font-semibold text-slate-800">{p.pontos} pts</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="card p-5" aria-labelledby="t-areas">
          <h2 id="t-areas" className="mb-1 font-semibold text-slate-900">
            Ranking por área
          </h2>
          <p className="mb-4 text-xs text-slate-500">Soma dos pontos das pessoas de cada área.</p>
          <ol className="space-y-3">
            {areas.map((a, i) => (
              <li key={a.area}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-slate-800">
                    {i + 1}. {a.area}
                  </span>
                  <span className="text-slate-600">{a.pontos} pts</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden>
                  <div className="h-full rounded-full bg-mare-600" style={{ width: `${(a.pontos / maxArea) * 100}%` }} />
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
