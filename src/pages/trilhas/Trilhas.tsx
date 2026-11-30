import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Clock, Layers, Star } from 'lucide-react';
import { TRILHAS } from '../../data/trilhas';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { progressoTrilha } from '../../lib/indicadores';
import { BarraProgresso, Cabecalho, EstadoVazio } from '../../components/ui';
import Selo from '../../components/Selo';
import { AREAS } from '../../types';

export default function Trilhas() {
  const u = useUsuarioLogado();
  const progresso = useDados((s) => s.progresso);
  const [area, setArea] = useState<string>('Todas');

  const lista = TRILHAS.filter((t) => area === 'Todas' || t.area === area || t.area === 'Todas');

  return (
    <>
      <Cabecalho
        selo={<Selo de="trilhas" />}
        titulo="Trilhas de Conhecimento"
        subtitulo="Conteúdos organizados em módulos curtos, com quiz ao final. Aprovação com no mínimo 2 de 3 acertos. Ao concluir, registre no diário o que aprendeu."
      />

      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
        {['Todas', ...AREAS].map((a) => (
          <button key={a} type="button" onClick={() => setArea(a)} aria-pressed={area === a} className={`chip px-3 py-1 text-sm ${area === a ? 'border-mare-700 bg-mare-700 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-mare-300'}`}>
            {a}
          </button>
        ))}
      </div>

      {lista.length === 0 ? (
        <EstadoVazio icone={Layers} titulo="Nenhuma trilha para esta área" texto="Ainda não há trilhas específicas para esta área. Que tal sugerir uma ao RH?" />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {lista.map((t) => {
            const p = progressoTrilha({ progresso }, u.id, t);
            const minutos = t.modulos.reduce((a, m) => a + m.duracaoMin, 0);
            const designada = u.trilhasDesignadas?.includes(t.id);
            return (
              <Link key={t.id} to={`/trilhas/${t.id}`} className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <span className="chip border-mare-200 bg-mare-50 text-mare-800">{t.area === 'Todas' ? 'Todas as áreas' : t.area}</span>
                  <span className="flex gap-1">
                    {designada && (
                      <span className="chip border-amber-200 bg-amber-50 text-amber-800">
                        <Star className="h-3 w-3" aria-hidden /> Designada para você
                      </span>
                    )}
                    {p.completa && (
                      <span className="chip border-emerald-200 bg-emerald-50 text-emerald-800">
                        <Award className="h-3 w-3" aria-hidden /> Concluída
                      </span>
                    )}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-slate-900 group-hover:text-mare-700">{t.titulo}</h2>
                <p className="mt-1 flex-1 text-sm text-slate-600">{t.descricao}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5" aria-hidden /> {t.modulos.length} módulos
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden /> {minutos} min
                  </span>
                  <span className="ml-auto font-medium text-slate-700">{p.percentual}%</span>
                </div>
                <div className="mt-2">
                  <BarraProgresso valor={p.percentual} cor={p.completa ? 'bg-emerald-600' : 'bg-mare-600'} rotulo={`Progresso em ${t.titulo}`} />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
