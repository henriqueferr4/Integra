import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Toaster from './components/Toaster';
import Login from './pages/login/Login';
import Inicio from './pages/inicio/Inicio';
import Trilhas from './pages/trilhas/Trilhas';
import TrilhaDetalhe from './pages/trilhas/TrilhaDetalhe';
import ModuloPagina from './pages/trilhas/ModuloPagina';
import Certificado from './pages/trilhas/Certificado';
import Processos from './pages/processos/Processos';
import DocumentoPagina from './pages/processos/DocumentoPagina';
import DocumentoForm from './pages/processos/DocumentoForm';
import Especialistas from './pages/especialistas/Especialistas';
import PerfilPessoa from './pages/especialistas/PerfilPessoa';
import MapaConhecimento from './pages/especialistas/MapaConhecimento';
import Mentorias from './pages/mentorias/Mentorias';
import Forum from './pages/forum/Forum';
import PerguntaPagina from './pages/forum/PerguntaPagina';
import Diario from './pages/diario/Diario';
import Conquistas from './pages/conquistas/Conquistas';
import Sobre from './pages/sobre/Sobre';
import Configuracoes from './pages/configuracoes/Configuracoes';
import NaoEncontrada from './pages/NaoEncontrada';

// O painel usa gráficos (Recharts) e é carregado sob demanda para deixar o site mais leve.
const Painel = lazy(() => import('./pages/painel/Painel'));

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/inicio" element={<Inicio />} />
          <Route path="/trilhas" element={<Trilhas />} />
          <Route path="/trilhas/:trilhaId" element={<TrilhaDetalhe />} />
          <Route path="/trilhas/:trilhaId/modulo/:moduloId" element={<ModuloPagina />} />
          <Route path="/trilhas/:trilhaId/certificado" element={<Certificado />} />
          <Route path="/processos" element={<Processos />} />
          <Route path="/processos/novo" element={<DocumentoForm />} />
          <Route path="/processos/:docId" element={<DocumentoPagina />} />
          <Route path="/processos/:docId/editar" element={<DocumentoForm />} />
          <Route path="/especialistas" element={<Especialistas />} />
          <Route path="/especialistas/mapa" element={<MapaConhecimento />} />
          <Route path="/especialistas/:pessoaId" element={<PerfilPessoa />} />
          <Route path="/mentorias" element={<Mentorias />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/forum/:perguntaId" element={<PerguntaPagina />} />
          <Route path="/diario" element={<Diario />} />
          <Route path="/conquistas" element={<Conquistas />} />
          <Route
            path="/painel"
            element={
              <Suspense fallback={<p className="text-sm text-slate-500">Carregando indicadores…</p>}>
                <Painel />
              </Suspense>
            }
          />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
      <Toaster />
    </>
  );
}
