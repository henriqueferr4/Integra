import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, HardDrive, LogOut, RotateCcw } from 'lucide-react';
import { useUsuarioLogado, useSessao } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { Cabecalho, Confirmar } from '../../components/ui';
import Avatar from '../../components/Avatar';
import { NOME_PERFIL } from '../../lib/permissoes';
import { toast } from '../../store/toast';

export default function Configuracoes() {
  const u = useUsuarioLogado();
  const navegar = useNavigate();
  const sair = useSessao((s) => s.sair);
  const restaurar = useDados((s) => s.restaurarDemonstracao);
  const dados = useDados();
  const [confirmar, setConfirmar] = useState(false);

  const tamanho = new Blob([localStorage.getItem('integra-dados') ?? '']).size;

  return (
    <>
      <Cabecalho titulo="Configurações" subtitulo="Perfil atual e dados de demonstração." />

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="mb-4 font-semibold text-slate-900">Perfil atual</h2>
          <div className="flex items-center gap-3">
            <Avatar pessoa={u} tamanho="lg" />
            <div>
              <p className="font-semibold text-slate-900">{u.nome}</p>
              <p className="text-sm text-slate-600">
                {u.cargo} · {u.area}
              </p>
              <p className="text-xs text-slate-500">{NOME_PERFIL[u.perfil]}</p>
            </div>
          </div>
          <button
            type="button"
            className="btn-secundario mt-5"
            onClick={() => {
              sair();
              navegar('/');
            }}
          >
            <LogOut className="h-4 w-4" aria-hidden /> Sair e escolher outro perfil
          </button>
        </section>

        <section className="card p-5">
          <h2 className="mb-1 flex items-center gap-2 font-semibold text-slate-900">
            <Database className="h-4 w-4 text-mare-600" aria-hidden /> Dados de demonstração
          </h2>
          <p className="text-sm text-slate-600">
            Todos os dados ficam salvos apenas neste navegador (localStorage). Nada é enviado para servidores. Para recomeçar a apresentação do zero, restaure os dados
            originais.
          </p>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
            {[
              ['Documentos', dados.documentos.length],
              ['Perguntas', dados.perguntas.length],
              ['Diário', dados.diario.length],
              ['Mentorias', dados.mentorias.length],
              ['Módulos feitos', dados.progresso.length],
              ['Pessoas', dados.colaboradores.length],
            ].map(([rotulo, valor]) => (
              <div key={rotulo} className="rounded-lg bg-slate-50 p-2">
                <dt className="text-xs text-slate-500">{rotulo}</dt>
                <dd className="text-lg font-bold text-slate-800">{valor}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
            <HardDrive className="h-3.5 w-3.5" aria-hidden /> Ocupando {(tamanho / 1024).toFixed(1).replace('.', ',')} KB no navegador
          </p>
          <button type="button" className="btn-perigo mt-5" onClick={() => setConfirmar(true)}>
            <RotateCcw className="h-4 w-4" aria-hidden /> Restaurar dados de demonstração
          </button>
        </section>
      </div>

      <Confirmar
        aberto={confirmar}
        titulo="Restaurar dados de demonstração?"
        texto="Todas as perguntas, respostas, documentos, registros de diário, mentorias e progresso criados durante o uso serão apagados e substituídos pelos dados originais."
        rotuloConfirmar="Restaurar"
        onCancelar={() => setConfirmar(false)}
        onConfirmar={() => {
          restaurar();
          setConfirmar(false);
          toast('Dados de demonstração restaurados!');
        }}
      />
    </>
  );
}
