import type { Area, Dados } from '../types';
import { AREAS } from '../types';
import { TRILHAS } from '../data/trilhas';
import { progressoTrilha } from './indicadores';

export const PONTOS = {
  resposta: 10,
  aceita: 20,
  documento: 30,
  modulo: 15,
  diario: 5,
} as const;

export interface Estatisticas {
  respostas: number;
  aceitas: number;
  documentos: number;
  modulos: number;
  diarios: number;
  perguntas: number;
  mentoriasDadas: number;
  trilhasCompletas: number;
}

export function estatisticas(d: Dados, usuarioId: string): Estatisticas {
  let respostas = 0;
  let aceitas = 0;
  for (const p of d.perguntas) {
    for (const r of p.respostas) {
      if (r.autorId === usuarioId) {
        respostas++;
        if (p.aceitaId === r.id) aceitas++;
      }
    }
  }
  return {
    respostas,
    aceitas,
    documentos: d.documentos.filter((doc) => doc.autorId === usuarioId).length,
    modulos: d.progresso.filter((p) => p.usuarioId === usuarioId).length,
    diarios: d.diario.filter((r) => r.autorId === usuarioId).length,
    perguntas: d.perguntas.filter((p) => p.autorId === usuarioId).length,
    mentoriasDadas: d.mentorias.filter((m) => m.especialistaId === usuarioId && m.status === 'aceita').length,
    trilhasCompletas: TRILHAS.filter((t) => progressoTrilha(d, usuarioId, t).completa).length,
  };
}

export function detalhePontos(e: Estatisticas) {
  return [
    { acao: 'Respostas no fórum', qtd: e.respostas, unit: PONTOS.resposta },
    { acao: 'Respostas aceitas', qtd: e.aceitas, unit: PONTOS.aceita },
    { acao: 'Documentos criados', qtd: e.documentos, unit: PONTOS.documento },
    { acao: 'Módulos concluídos', qtd: e.modulos, unit: PONTOS.modulo },
    { acao: 'Registros no diário', qtd: e.diarios, unit: PONTOS.diario },
  ].map((l) => ({ ...l, pontos: l.qtd * l.unit }));
}

export function pontos(d: Dados, usuarioId: string): number {
  return detalhePontos(estatisticas(d, usuarioId)).reduce((a, l) => a + l.pontos, 0);
}

export interface Medalha {
  id: string;
  nome: string;
  descricao: string;
  emoji: string;
  conquistada: boolean;
}

export function medalhas(d: Dados, usuarioId: string): Medalha[] {
  const e = estatisticas(d, usuarioId);
  const total = e.respostas + e.documentos + e.modulos + e.diarios + e.perguntas;
  return [
    { id: 'primeira', nome: 'Primeira contribuição', descricao: 'Fez a primeira ação no Integra', emoji: '🌱', conquistada: total > 0 },
    { id: 'curioso', nome: 'Curioso', descricao: 'Fez 2 ou mais perguntas no fórum', emoji: '❓', conquistada: e.perguntas >= 2 },
    { id: 'reflexivo', nome: 'Reflexivo', descricao: 'Registrou 3 ou mais aprendizados no diário', emoji: '📓', conquistada: e.diarios >= 3 },
    { id: 'aprendiz', nome: 'Aprendiz dedicado', descricao: 'Concluiu 5 ou mais módulos', emoji: '🎓', conquistada: e.modulos >= 5 },
    { id: 'trilha', nome: 'Trilha completa', descricao: 'Concluiu uma trilha inteira', emoji: '🏁', conquistada: e.trilhasCompletas >= 1 },
    { id: 'solucionador', nome: 'Solucionador', descricao: 'Teve uma resposta aceita no fórum', emoji: '✅', conquistada: e.aceitas >= 1 },
    { id: 'mentor', nome: 'Mentor', descricao: 'Aceitou ao menos um pedido de mentoria', emoji: '🤝', conquistada: e.mentoriasDadas >= 1 },
    { id: 'documentador', nome: 'Documentador', descricao: 'Criou 2 ou mais documentos na base', emoji: '📚', conquistada: e.documentos >= 2 },
  ];
}

export function rankingPessoas(d: Dados) {
  return d.colaboradores
    .map((c) => ({ colaborador: c, pontos: pontos(d, c.id) }))
    .sort((a, b) => b.pontos - a.pontos);
}

export function rankingAreas(d: Dados): { area: Area; pontos: number; pessoas: number }[] {
  const pessoas = rankingPessoas(d);
  return AREAS.map((area) => {
    const daArea = pessoas.filter((p) => p.colaborador.area === area);
    return { area, pontos: daArea.reduce((a, p) => a + p.pontos, 0), pessoas: daArea.length };
  }).sort((a, b) => b.pontos - a.pontos);
}
