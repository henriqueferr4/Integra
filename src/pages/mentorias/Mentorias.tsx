import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, Check, Handshake, Inbox, Send, X } from 'lucide-react';
import { useUsuarioLogado } from '../../store/sessao';
import { useDados } from '../../store/dados';
import { usePessoa } from '../../store/hooks';
import { recebeMentorias } from '../../lib/permissoes';
import { Cabecalho, EstadoVazio } from '../../components/ui';
import Selo from '../../components/Selo';
import Avatar from '../../components/Avatar';
import { formatarDataHora, tempoRelativo } from '../../lib/datas';
import { toast } from '../../store/toast';
import type { Mentoria, StatusMentoria } from '../../types';

const STATUS: Record<StatusMentoria, { rotulo: string; classe: string }> = {
  pendente: { rotulo: 'Pendente', classe: 'border-amber-200 bg-amber-50 text-amber-800' },
  aceita: { rotulo: 'Aceita', classe: 'border-emerald-200 bg-emerald-50 text-emerald-800' },
  recusada: { rotulo: 'Recusada', classe: 'border-slate-200 bg-slate-100 text-slate-600' },
};

export default function Mentorias() {
  const u = useUsuarioLogado();
  const mentorias = useDados((s) => s.mentorias);
  const recebe = recebeMentorias(u);
  const [aba, setAba] = useState<'recebidas' | 'enviadas'>(recebe ? 'recebidas' : 'enviadas');

  const recebidas = mentorias.filter((m) => m.especialistaId === u.id);
  const enviadas = mentorias.filter((m) => m.solicitanteId === u.id);
  const lista = aba === 'recebidas' ? recebidas : enviadas;
  const ordenada = [...lista].sort((a, b) => (a.status === 'pendente' ? -1 : 0) - (b.status === 'pendente' ? -1 : 0) || b.criadaEm.localeCompare(a.criadaEm));

  return (
    <>
      <Cabecalho
        selo={<Selo de="mentorias" />}
        titulo="Mentorias"
        subtitulo="Conversas individuais com especialistas: a forma mais direta de transferir conhecimento tácito — macetes, julgamento e experiência que não cabem em um manual."
        acoes={
          <Link to="/especialistas" className="btn-primario">
            <Handshake className="h-4 w-4" aria-hidden /> Encontrar especialista
          </Link>
        }
      />

      {recebe && (
        <div className="mb-5 inline-flex rounded-lg border border-slate-200 bg-white p-1" role="tablist">
          <button type="button" role="tab" aria-selected={aba === 'recebidas'} onClick={() => setAba('recebidas')} className={`btn btn-sm ${aba === 'recebidas' ? 'bg-mare-700 text-white' : 'text-slate-600'}`}>
            <Inbox className="h-4 w-4" aria-hidden /> Recebidas ({recebidas.filter((m) => m.status === 'pendente').length} pendentes)
          </button>
          <button type="button" role="tab" aria-selected={aba === 'enviadas'} onClick={() => setAba('enviadas')} className={`btn btn-sm ${aba === 'enviadas' ? 'bg-mare-700 text-white' : 'text-slate-600'}`}>
            <Send className="h-4 w-4" aria-hidden /> Enviadas ({enviadas.length})
          </button>
        </div>
      )}

      {ordenada.length === 0 ? (
        <EstadoVazio
          icone={Handshake}
          titulo={aba === 'recebidas' ? 'Nenhum pedido recebido' : 'Você ainda não pediu nenhuma mentoria'}
          texto={aba === 'recebidas' ? 'Quando um colega pedir sua ajuda, o pedido aparece aqui.' : 'Procure um especialista pela competência e envie um pedido com tema, mensagem e horário.'}
          acao={
            aba === 'enviadas' ? (
              <Link to="/especialistas" className="btn-primario">
                Ver especialistas
              </Link>
            ) : undefined
          }
        />
      ) : (
        <ul className="space-y-4">
          {ordenada.map((m) => (
            <ItemMentoria key={m.id} m={m} recebida={aba === 'recebidas'} />
          ))}
        </ul>
      )}
    </>
  );
}

function ItemMentoria({ m, recebida }: { m: Mentoria; recebida: boolean }) {
  const pessoa = usePessoa();
  const responder = useDados((s) => s.responderMentoria);
  const [resposta, setResposta] = useState('');
  const outro = pessoa(recebida ? m.solicitanteId : m.especialistaId);

  const decidir = (status: StatusMentoria) => {
    responder(m.id, status, resposta.trim());
    toast(status === 'aceita' ? 'Mentoria aceita! Obrigado por compartilhar seu conhecimento.' : 'Pedido recusado.', status === 'aceita' ? 'sucesso' : 'info');
  };

  return (
    <li className="card p-5">
      <div className="flex flex-wrap items-start gap-3">
        <Avatar pessoa={outro} />
        <div className="min-w-0 flex-1">
          <p className="text-xs text-slate-500">
            {recebida ? 'Pedido de' : 'Pedido para'} <strong className="text-slate-700">{outro?.nome}</strong> · {tempoRelativo(m.criadaEm)}
          </p>
          <p className="font-semibold text-slate-900">{m.tema}</p>
        </div>
        <span className={`chip ${STATUS[m.status].classe}`}>{STATUS[m.status].rotulo}</span>
      </div>
      <p className="mt-3 text-sm text-slate-700">{m.mensagem}</p>
      <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
        <CalendarClock className="h-4 w-4" aria-hidden /> Horário sugerido: {formatarDataHora(m.horario)}
      </p>
      {m.respostaEspecialista && (
        <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
          <strong>Resposta:</strong> {m.respostaEspecialista}
        </p>
      )}
      {recebida && m.status === 'pendente' && (
        <div className="mt-4 border-t border-slate-100 pt-4">
          <label htmlFor={`resp-${m.id}`} className="label">
            Mensagem para {outro?.nome.split(' ')[0]} (opcional)
          </label>
          <input id={`resp-${m.id}`} className="input" value={resposta} onChange={(e) => setResposta(e.target.value)} placeholder="Ex.: Combinado! Me encontre no gate 2." />
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" className="btn-secundario" onClick={() => decidir('recusada')}>
              <X className="h-4 w-4" aria-hidden /> Recusar
            </button>
            <button type="button" className="btn-primario" onClick={() => decidir('aceita')}>
              <Check className="h-4 w-4" aria-hidden /> Aceitar
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
