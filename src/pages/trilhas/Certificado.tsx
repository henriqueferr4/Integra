import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Lock, Printer } from 'lucide-react';
import { TRILHAS } from '../../data/trilhas';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { progressoTrilha } from '../../lib/indicadores';
import { EstadoVazio } from '../../components/ui';
import Logo from '../../components/Logo';
import NaoEncontrada from '../NaoEncontrada';
import { formatarData } from '../../lib/datas';

export default function Certificado() {
  const { trilhaId } = useParams();
  const u = useUsuarioLogado();
  const progresso = useDados((s) => s.progresso);
  const trilha = TRILHAS.find((t) => t.id === trilhaId);
  if (!trilha) return <NaoEncontrada />;

  const p = progressoTrilha({ progresso }, u.id, trilha);
  if (!p.completa)
    return (
      <EstadoVazio
        icone={Lock}
        titulo="Certificado ainda bloqueado"
        texto={`Conclua todos os módulos de "${trilha.titulo}" para liberar o certificado (${p.concluidos}/${p.total}).`}
        acao={
          <Link to={`/trilhas/${trilha.id}`} className="btn-primario">
            Ir para a trilha
          </Link>
        }
      />
    );

  const registros = progresso.filter((x) => x.usuarioId === u.id && x.trilhaId === trilha.id);
  const datas = registros.map((r) => r.concluidoEm).sort();
  const data = datas[datas.length - 1] ?? new Date().toISOString();
  const horas = trilha.modulos.reduce((a, m) => a + m.duracaoMin, 0);

  return (
    <>
      <div className="nao-imprimir mb-4 flex items-center justify-between">
        <Link to={`/trilhas/${trilha.id}`} className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-mare-700">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Voltar à trilha
        </Link>
        <button type="button" className="btn-secundario" onClick={() => window.print()}>
          <Printer className="h-4 w-4" aria-hidden /> Imprimir
        </button>
      </div>

      <div className="mx-auto max-w-3xl rounded-2xl bg-gradient-to-br from-mare-700 to-mare-900 p-2 shadow-xl">
        <div className="rounded-xl border-4 border-double border-destaque-400 bg-white px-6 py-12 text-center sm:px-12">
          <div className="flex justify-center">
            <Logo />
          </div>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-mare-700">Certificado de conclusão</p>
          <p className="mt-6 text-slate-600">Certificamos que</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">{u.nome}</p>
          <p className="mt-4 text-slate-600">concluiu com aproveitamento a trilha de conhecimento</p>
          <p className="mt-2 text-2xl font-semibold text-mare-800">{trilha.titulo}</p>
          <p className="mt-4 text-sm text-slate-500">
            {trilha.modulos.length} módulos · {horas} minutos de conteúdo · aprovado(a) em todos os quizzes
          </p>
          <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-slate-200 pt-6 text-sm sm:flex-row">
            <div>
              <p className="font-semibold text-slate-800">Helena Rocha</p>
              <p className="text-slate-500">Gerente de RH e Desenvolvimento</p>
            </div>
            <div className="text-4xl" aria-hidden>
              🏅
            </div>
            <div>
              <p className="font-semibold text-slate-800">{formatarData(data)}</p>
              <p className="text-slate-500">Maré Logística S.A.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
