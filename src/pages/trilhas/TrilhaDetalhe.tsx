import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, CheckCircle2, Clock, PlayCircle } from 'lucide-react';
import { TRILHAS } from '../../data/trilhas';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { modulosConcluidos, progressoTrilha } from '../../lib/indicadores';
import { BarraProgresso, Cabecalho } from '../../components/ui';
import Selo from '../../components/Selo';
import NaoEncontrada from '../NaoEncontrada';
import { formatarData } from '../../lib/datas';

export default function TrilhaDetalhe() {
  const { trilhaId } = useParams();
  const u = useUsuarioLogado();
  const progresso = useDados((s) => s.progresso);
  const trilha = TRILHAS.find((t) => t.id === trilhaId);
  if (!trilha) return <NaoEncontrada texto="Trilha não encontrada." />;

  const p = progressoTrilha({ progresso }, u.id, trilha);
  const feitos = modulosConcluidos({ progresso }, u.id);
  const proximo = trilha.modulos.find((m) => !feitos.has(m.id));

  return (
    <>
      <Link to="/trilhas" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-mare-700">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Todas as trilhas
      </Link>
      <Cabecalho
        selo={<Selo de="trilhas" />}
        titulo={trilha.titulo}
        subtitulo={trilha.descricao}
        acoes={
          p.completa ? (
            <Link to={`/trilhas/${trilha.id}/certificado`} className="btn-destaque">
              <Award className="h-4 w-4" aria-hidden /> Ver certificado
            </Link>
          ) : proximo ? (
            <Link to={`/trilhas/${trilha.id}/modulo/${proximo.id}`} className="btn-primario">
              <PlayCircle className="h-4 w-4" aria-hidden /> {p.concluidos ? 'Continuar' : 'Começar'}
            </Link>
          ) : undefined
        }
      />

      <div className="card mb-5 p-5">
        <div className="mb-2 flex justify-between text-sm">
          <span className="font-medium text-slate-700">Seu progresso</span>
          <span className="text-slate-500">
            {p.concluidos} de {p.total} módulos · {p.percentual}%
          </span>
        </div>
        <BarraProgresso valor={p.percentual} cor={p.completa ? 'bg-emerald-600' : 'bg-mare-600'} />
      </div>

      <ol className="space-y-3">
        {trilha.modulos.map((m, i) => {
          const reg = progresso.find((x) => x.usuarioId === u.id && x.moduloId === m.id);
          return (
            <li key={m.id}>
              <Link to={`/trilhas/${trilha.id}/modulo/${m.id}`} className="card flex items-center gap-4 p-4 transition hover:border-mare-300">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${reg ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                  {reg ? <CheckCircle2 className="h-5 w-5" aria-label="Concluído" /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium text-slate-900">{m.titulo}</span>
                  <span className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden /> {m.duracaoMin} min
                    </span>
                    <span>Quiz com {m.quiz.length} perguntas</span>
                    {reg && (
                      <span className="text-emerald-700">
                        Concluído em {formatarData(reg.concluidoEm)} · {reg.acertos}/{m.quiz.length} acertos
                      </span>
                    )}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
