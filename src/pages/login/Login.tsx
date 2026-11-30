import { useNavigate } from 'react-router-dom';
import { ArrowRight, BarChart3, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import Logo from '../../components/Logo';
import Avatar from '../../components/Avatar';
import { useDados } from '../../store/dados';
import { useSessao } from '../../store/sessao';
import { NOME_PERFIL } from '../../lib/permissoes';
import { toast } from '../../store/toast';
import type { Perfil } from '../../types';

const GRUPOS: { perfil: Perfil; icone: typeof GraduationCap; descricao: string; cor: string }[] = [
  { perfil: 'novo', icone: GraduationCap, descricao: 'Segue trilhas, faz perguntas, escreve no diário e procura especialistas.', cor: 'text-sky-700 bg-sky-50' },
  { perfil: 'especialista', icone: BookOpen, descricao: 'Responde perguntas, escreve documentos, promove respostas a documento e atende mentorias.', cor: 'text-amber-700 bg-amber-50' },
  { perfil: 'gestor', icone: BarChart3, descricao: 'Tudo o que os outros perfis fazem, mais o Painel de indicadores de GC.', cor: 'text-violet-700 bg-violet-50' },
];

const SUGERIDOS = ['c1', 'c4', 'c9'];

export default function Login() {
  const colaboradores = useDados((s) => s.colaboradores);
  const { usuarioId, entrar } = useSessao();
  const navegar = useNavigate();

  const escolher = (id: string, nome: string) => {
    entrar(id);
    toast(`Bem-vindo(a), ${nome.split(' ')[0]}!`, 'info');
    navegar('/inicio');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-mare-950 via-mare-900 to-mare-700">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-10 flex flex-col items-center text-center">
          <Logo claro tamanho={52} />
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">Gestão do Conhecimento para novos colaboradores</h1>
          <p className="mt-3 max-w-2xl text-mare-100">
            Escolha uma persona para entrar no Integra da <strong className="text-white">Maré Logística S.A.</strong> Não há senha — é um login simulado para
            demonstração. Você pode trocar de perfil a qualquer momento.
          </p>
        </div>

        <div className="space-y-8">
          {GRUPOS.map((g) => (
            <section key={g.perfil} aria-labelledby={`grupo-${g.perfil}`}>
              <div className="mb-3 flex items-center gap-3">
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${g.cor}`}>
                  <g.icone className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h2 id={`grupo-${g.perfil}`} className="font-semibold text-white">
                    {NOME_PERFIL[g.perfil]}
                  </h2>
                  <p className="text-sm text-mare-200">{g.descricao}</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {colaboradores
                  .filter((c) => c.perfil === g.perfil)
                  .map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => escolher(c.id, c.nome)}
                      className={`group relative flex items-center gap-3 rounded-xl border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-destaque-400 ${
                        usuarioId === c.id ? 'border-destaque-500 ring-2 ring-destaque-400' : 'border-transparent'
                      }`}
                    >
                      <Avatar pessoa={c} tamanho="lg" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-slate-900">{c.nome}</span>
                        <span className="block truncate text-sm text-slate-600">{c.cargo}</span>
                        <span className="block text-xs text-slate-500">{c.area}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-mare-600" aria-hidden />
                      {SUGERIDOS.includes(c.id) && (
                        <span className="absolute -top-2 right-3 inline-flex items-center gap-1 rounded-full bg-destaque-500 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-900">
                          <Sparkles className="h-3 w-3" aria-hidden /> Roteiro da demo
                        </span>
                      )}
                    </button>
                  ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-mare-300">
          Projeto acadêmico — Sistemas Corporativos · Empresa e pessoas fictícias · Os dados ficam apenas no seu navegador.
        </p>
      </div>
    </div>
  );
}
