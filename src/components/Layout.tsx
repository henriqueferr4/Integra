import { useEffect, useState } from 'react';
import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  GraduationCap,
  Handshake,
  Home,
  Info,
  Menu,
  MessagesSquare,
  NotebookPen,
  Repeat,
  Settings,
  Trophy,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import Logo from './Logo';
import Avatar from './Avatar';
import { useUsuario } from '../store/sessao';
import { useDados } from '../store/dados';
import { NOME_PERFIL, podeVerPainel } from '../lib/permissoes';
import type { Perfil } from '../types';

interface ItemMenu {
  para: string;
  rotulo: string;
  icone: LucideIcon;
  seci?: string;
  apenasGestor?: boolean;
}

const MENU: ItemMenu[] = [
  { para: '/inicio', rotulo: 'Início', icone: Home },
  { para: '/trilhas', rotulo: 'Trilhas', icone: GraduationCap, seci: 'I' },
  { para: '/processos', rotulo: 'Base de Processos', icone: BookOpen, seci: 'C' },
  { para: '/especialistas', rotulo: 'Especialistas', icone: Users, seci: 'S' },
  { para: '/mentorias', rotulo: 'Mentorias', icone: Handshake, seci: 'S' },
  { para: '/forum', rotulo: 'Fórum de Dúvidas', icone: MessagesSquare, seci: 'S·E' },
  { para: '/diario', rotulo: 'Diário', icone: NotebookPen, seci: 'E' },
  { para: '/conquistas', rotulo: 'Conquistas', icone: Trophy },
  { para: '/painel', rotulo: 'Painel de GC', icone: BarChart3, apenasGestor: true },
];

const MENU_RODAPE: ItemMenu[] = [
  { para: '/sobre', rotulo: 'Sobre a GC', icone: Info },
  { para: '/configuracoes', rotulo: 'Configurações', icone: Settings },
];

const COR_PERFIL: Record<Perfil, string> = {
  novo: 'bg-sky-100 text-sky-800',
  especialista: 'bg-amber-100 text-amber-800',
  gestor: 'bg-violet-100 text-violet-800',
};

export default function Layout() {
  const usuario = useUsuario();
  const mentorias = useDados((s) => s.mentorias);
  const [menuAberto, setMenuAberto] = useState(false);
  const local = useLocation();
  const navegar = useNavigate();

  useEffect(() => {
    setMenuAberto(false);
    window.scrollTo(0, 0);
  }, [local.pathname]);

  if (!usuario) return <Navigate to="/" replace />;

  const pendentes = mentorias.filter((m) => m.especialistaId === usuario.id && m.status === 'pendente').length;

  const link = (item: ItemMenu) => (
    <NavLink
      key={item.para}
      to={item.para}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
          isActive ? 'bg-white/15 text-white' : 'text-mare-100 hover:bg-white/10 hover:text-white'
        }`
      }
    >
      <item.icone className="h-[18px] w-[18px] shrink-0" aria-hidden />
      <span className="flex-1">{item.rotulo}</span>
      {item.para === '/mentorias' && pendentes > 0 && (
        <span className="rounded-full bg-destaque-500 px-1.5 text-[11px] font-bold text-slate-900" aria-label={`${pendentes} pedidos pendentes`}>
          {pendentes}
        </span>
      )}
      {item.seci && <span className="text-[10px] font-semibold tracking-wider text-mare-300 group-hover:text-mare-200">{item.seci}</span>}
    </NavLink>
  );

  return (
    <div className="min-h-screen">
      {/* Fundo escuro do menu no celular */}
      {menuAberto && <div className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden" onClick={() => setMenuAberto(false)} aria-hidden />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-mare-900 transition-transform lg:translate-x-0 ${
          menuAberto ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Menu principal"
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo claro tamanho={34} />
          <button type="button" className="rounded p-1 text-mare-100 hover:bg-white/10 lg:hidden" onClick={() => setMenuAberto(false)} aria-label="Fechar menu">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-2">
          {MENU.filter((i) => !i.apenasGestor || podeVerPainel(usuario)).map(link)}
          <div className="my-3 border-t border-white/10" />
          {MENU_RODAPE.map(link)}
        </nav>
        <div className="m-3 rounded-lg bg-white/5 p-3 text-[11px] leading-snug text-mare-200">
          Organizado pelo modelo <strong className="text-white">SECI</strong> de Nonaka & Takeuchi.
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
          <button type="button" className="btn-fantasma -ml-2 p-2 lg:hidden" onClick={() => setMenuAberto(true)} aria-label="Abrir menu" aria-expanded={menuAberto}>
            <Menu className="h-5 w-5" />
          </button>
          <div className="lg:hidden">
            <Logo tamanho={28} comTexto={false} />
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold leading-tight text-slate-900">{usuario.nome}</p>
              <p className="text-xs text-slate-500">{usuario.cargo}</p>
            </div>
            <Avatar pessoa={usuario} tamanho="sm" />
            <span className={`chip hidden border-transparent md:inline-flex ${COR_PERFIL[usuario.perfil]}`}>{NOME_PERFIL[usuario.perfil]}</span>
            <button type="button" className="btn-destaque btn-sm" onClick={() => navegar('/')} title="Trocar de perfil">
              <Repeat className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">Trocar perfil</span>
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
