import { useState } from 'react';
import { Modal } from './ui';
import Avatar from './Avatar';
import { useDados } from '../store/dados';
import { useUsuarioLogado } from '../store/sessao';
import { toast } from '../store/toast';
import type { Colaborador } from '../types';

function sugestaoHorario(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  d.setHours(10, 0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function SolicitarMentoria({ especialista, aberto, onFechar }: { especialista: Colaborador; aberto: boolean; onFechar: () => void }) {
  const u = useUsuarioLogado();
  const solicitar = useDados((s) => s.solicitarMentoria);
  const [tema, setTema] = useState(especialista.competencias[0] ?? '');
  const [mensagem, setMensagem] = useState('');
  const [horario, setHorario] = useState(sugestaoHorario);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    solicitar({ solicitanteId: u.id, especialistaId: especialista.id, tema: tema.trim(), mensagem: mensagem.trim(), horario: new Date(horario).toISOString() });
    toast(`Pedido de mentoria enviado para ${especialista.nome.split(' ')[0]}!`);
    setMensagem('');
    onFechar();
  };

  return (
    <Modal aberto={aberto} titulo="Solicitar mentoria" onFechar={onFechar}>
      <form onSubmit={enviar}>
        <div className="mb-4 flex items-center gap-3 rounded-lg bg-slate-50 p-3">
          <Avatar pessoa={especialista} />
          <div>
            <p className="font-medium text-slate-900">{especialista.nome}</p>
            <p className="text-xs text-slate-500">{especialista.cargo}</p>
          </div>
        </div>
        <label htmlFor="m-tema" className="label">
          Tema *
        </label>
        <input id="m-tema" list="m-temas" required className="input" value={tema} onChange={(e) => setTema(e.target.value)} />
        <datalist id="m-temas">
          {especialista.competencias.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        <label htmlFor="m-msg" className="label mt-3">
          Mensagem *
        </label>
        <textarea
          id="m-msg"
          required
          className="input min-h-[100px]"
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Conte o que você gostaria de aprender e por quê."
        />
        <label htmlFor="m-hora" className="label mt-3">
          Horário sugerido *
        </label>
        <input id="m-hora" type="datetime-local" required className="input" value={horario} onChange={(e) => setHorario(e.target.value)} />
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="btn-secundario" onClick={onFechar}>
            Cancelar
          </button>
          <button type="submit" className="btn-primario" disabled={!tema.trim() || !mensagem.trim() || !horario}>
            Enviar pedido
          </button>
        </div>
      </form>
    </Modal>
  );
}
