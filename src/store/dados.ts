import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Area, CategoriaDoc, Dados, Documento, Mentoria, Pergunta, RegistroDiario, StatusMentoria } from '../types';
import { criarSeed } from '../data/seed';
import { novoId } from '../lib/datas';

export interface NovoDocumento {
  titulo: string;
  categoria: CategoriaDoc;
  tags: string[];
  conteudo: string;
  origemPerguntaId?: string;
  origemDiarioId?: string;
}

interface Acoes {
  alternarChecklist: (usuarioId: string, itemId: string) => void;
  concluirModulo: (usuarioId: string, trilhaId: string, moduloId: string, acertos: number) => void;

  adicionarDiario: (r: Omit<RegistroDiario, 'id' | 'data'>) => string;
  atualizarDiario: (id: string, patch: Partial<RegistroDiario>) => void;
  removerDiario: (id: string) => void;

  criarDocumento: (doc: NovoDocumento, autorId: string) => string;
  editarDocumento: (id: string, doc: Omit<NovoDocumento, 'origemPerguntaId' | 'origemDiarioId'>, autorId: string, nota: string) => void;
  removerDocumento: (id: string) => void;
  avaliarDocumento: (id: string, usuarioId: string, util: boolean) => void;

  criarPergunta: (p: { titulo: string; descricao: string; tags: string[]; area: Area }, autorId: string) => string;
  responder: (perguntaId: string, autorId: string, texto: string) => void;
  votarResposta: (perguntaId: string, respostaId: string, usuarioId: string) => void;
  aceitarResposta: (perguntaId: string, respostaId: string | undefined) => void;
  removerPergunta: (id: string) => void;

  solicitarMentoria: (m: Omit<Mentoria, 'id' | 'status' | 'criadaEm'>) => void;
  responderMentoria: (id: string, status: StatusMentoria, resposta?: string) => void;

  restaurarDemonstracao: () => void;
}

export type DadosStore = Dados & Acoes;

const agora = () => new Date().toISOString();

export const useDados = create<DadosStore>()(
  persist(
    (set) => ({
      ...criarSeed(),

      alternarChecklist: (usuarioId, itemId) =>
        set((s) => {
          const atual = s.checklistFeito[usuarioId] ?? [];
          const novo = atual.includes(itemId) ? atual.filter((i) => i !== itemId) : [...atual, itemId];
          return { checklistFeito: { ...s.checklistFeito, [usuarioId]: novo } };
        }),

      concluirModulo: (usuarioId, trilhaId, moduloId, acertos) =>
        set((s) => {
          const existente = s.progresso.find((p) => p.usuarioId === usuarioId && p.moduloId === moduloId);
          if (existente) {
            return {
              progresso: s.progresso.map((p) => (p === existente ? { ...p, acertos: Math.max(p.acertos, acertos) } : p)),
            };
          }
          return { progresso: [...s.progresso, { usuarioId, trilhaId, moduloId, acertos, concluidoEm: agora() }] };
        }),

      adicionarDiario: (r) => {
        const id = novoId('e');
        set((s) => ({ diario: [{ ...r, id, data: agora() }, ...s.diario] }));
        return id;
      },
      atualizarDiario: (id, patch) =>
        set((s) => ({ diario: s.diario.map((r) => (r.id === id ? { ...r, ...patch } : r)) })),
      removerDiario: (id) => set((s) => ({ diario: s.diario.filter((r) => r.id !== id) })),

      criarDocumento: (doc, autorId) => {
        const id = novoId('d');
        const novo: Documento = {
          id,
          ...doc,
          autorId,
          criadoEm: agora(),
          atualizadoEm: agora(),
          versao: 1,
          historico: [],
          votosUteis: [],
          votosNaoUteis: [],
        };
        set((s) => ({
          documentos: [novo, ...s.documentos],
          perguntas: doc.origemPerguntaId
            ? s.perguntas.map((p) => (p.id === doc.origemPerguntaId ? { ...p, documentoId: id } : p))
            : s.perguntas,
          diario: doc.origemDiarioId
            ? s.diario.map((r) => (r.id === doc.origemDiarioId ? { ...r, documentoId: id } : r))
            : s.diario,
        }));
        return id;
      },
      editarDocumento: (id, doc, autorId, nota) =>
        set((s) => ({
          documentos: s.documentos.map((d) =>
            d.id === id
              ? {
                  ...d,
                  ...doc,
                  versao: d.versao + 1,
                  atualizadoEm: agora(),
                  historico: [
                    ...d.historico,
                    {
                      versao: d.versao,
                      titulo: d.titulo,
                      conteudo: d.conteudo,
                      autorId: d.ultimoEditorId ?? d.autorId,
                      data: d.atualizadoEm,
                      nota: d.notaVersao ?? (d.versao === 1 ? 'Criação do documento' : 'Atualização do conteúdo'),
                    },
                  ],
                  ultimoEditorId: autorId,
                  notaVersao: nota || 'Atualização do conteúdo',
                }
              : d,
          ),
        })),
      removerDocumento: (id) =>
        set((s) => ({
          documentos: s.documentos.filter((d) => d.id !== id),
          perguntas: s.perguntas.map((p) => (p.documentoId === id ? { ...p, documentoId: undefined } : p)),
          diario: s.diario.map((r) => (r.documentoId === id ? { ...r, documentoId: undefined } : r)),
        })),
      avaliarDocumento: (id, usuarioId, util) =>
        set((s) => ({
          documentos: s.documentos.map((d) => {
            if (d.id !== id) return d;
            const uteis = d.votosUteis.filter((u) => u !== usuarioId);
            const naoUteis = d.votosNaoUteis.filter((u) => u !== usuarioId);
            const jaVotou = util ? d.votosUteis.includes(usuarioId) : d.votosNaoUteis.includes(usuarioId);
            if (!jaVotou) (util ? uteis : naoUteis).push(usuarioId);
            return { ...d, votosUteis: uteis, votosNaoUteis: naoUteis };
          }),
        })),

      criarPergunta: (p, autorId) => {
        const id = novoId('p');
        const nova: Pergunta = { ...p, id, autorId, criadaEm: agora(), respostas: [] };
        set((s) => ({ perguntas: [nova, ...s.perguntas] }));
        return id;
      },
      responder: (perguntaId, autorId, texto) =>
        set((s) => ({
          perguntas: s.perguntas.map((p) =>
            p.id === perguntaId
              ? { ...p, respostas: [...p.respostas, { id: novoId('r'), autorId, texto, criadaEm: agora(), votos: [] }] }
              : p,
          ),
        })),
      votarResposta: (perguntaId, respostaId, usuarioId) =>
        set((s) => ({
          perguntas: s.perguntas.map((p) =>
            p.id === perguntaId
              ? {
                  ...p,
                  respostas: p.respostas.map((r) =>
                    r.id === respostaId
                      ? { ...r, votos: r.votos.includes(usuarioId) ? r.votos.filter((v) => v !== usuarioId) : [...r.votos, usuarioId] }
                      : r,
                  ),
                }
              : p,
          ),
        })),
      aceitarResposta: (perguntaId, respostaId) =>
        set((s) => ({ perguntas: s.perguntas.map((p) => (p.id === perguntaId ? { ...p, aceitaId: respostaId } : p)) })),
      removerPergunta: (id) => set((s) => ({ perguntas: s.perguntas.filter((p) => p.id !== id) })),

      solicitarMentoria: (m) =>
        set((s) => ({ mentorias: [{ ...m, id: novoId('mt'), status: 'pendente', criadaEm: agora() }, ...s.mentorias] })),
      responderMentoria: (id, status, resposta) =>
        set((s) => ({
          mentorias: s.mentorias.map((m) => (m.id === id ? { ...m, status, respostaEspecialista: resposta || m.respostaEspecialista } : m)),
        })),

      restaurarDemonstracao: () => set(() => ({ ...criarSeed() })),
    }),
    {
      name: 'integra-dados',
      version: 1,
    },
  ),
);
