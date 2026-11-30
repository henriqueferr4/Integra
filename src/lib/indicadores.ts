import type { Colaborador, Dados, Documento, EtapaSeci, Modulo, Trilha } from '../types';
import { TRILHAS } from '../data/trilhas';

// ─── Trilhas e onboarding ───────────────────────────────────────────

export function modulosConcluidos(d: Pick<Dados, 'progresso'>, usuarioId: string): Set<string> {
  return new Set(d.progresso.filter((p) => p.usuarioId === usuarioId).map((p) => p.moduloId));
}

export function progressoTrilha(d: Pick<Dados, 'progresso'>, usuarioId: string, trilha: Trilha) {
  const feitos = modulosConcluidos(d, usuarioId);
  const concluidos = trilha.modulos.filter((m) => feitos.has(m.id)).length;
  const total = trilha.modulos.length;
  return { concluidos, total, percentual: Math.round((concluidos / total) * 100), completa: concluidos === total };
}

export function trilhasDoUsuario(u: Colaborador): Trilha[] {
  const ids = u.trilhasDesignadas ?? [];
  return TRILHAS.filter((t) => ids.includes(t.id));
}

/** Onboarding = itens do checklist + módulos das trilhas designadas. */
export function progressoOnboarding(d: Dados, u: Colaborador) {
  const feitos = modulosConcluidos(d, u.id);
  const modulos = trilhasDoUsuario(u).flatMap((t) => t.modulos);
  const modulosFeitos = modulos.filter((m) => feitos.has(m.id)).length;
  const checklistFeitos = (d.checklistFeito[u.id] ?? []).filter((id) => d.checklist.some((c) => c.id === id)).length;
  const total = modulos.length + d.checklist.length;
  const feitosTotal = modulosFeitos + checklistFeitos;
  return {
    percentual: total ? Math.round((feitosTotal / total) * 100) : 0,
    modulosFeitos,
    modulosTotal: modulos.length,
    checklistFeitos,
    checklistTotal: d.checklist.length,
  };
}

export function proximoModulo(d: Dados, u: Colaborador): { trilha: Trilha; modulo: Modulo } | null {
  const feitos = modulosConcluidos(d, u.id);
  const trilhas = trilhasDoUsuario(u).length ? trilhasDoUsuario(u) : TRILHAS;
  for (const trilha of trilhas) {
    const modulo = trilha.modulos.find((m) => !feitos.has(m.id));
    if (modulo) return { trilha, modulo };
  }
  return null;
}

// ─── Painel de GC ───────────────────────────────────────────────────

export interface EtapaFunil {
  etapa: EtapaSeci;
  nome: string;
  descricao: string;
  valor: number;
}

export function funilSeci(d: Dados): EtapaFunil[] {
  const mentorias = d.mentorias.filter((m) => m.status !== 'recusada').length;
  const respostas = d.perguntas.reduce((acc, p) => acc + p.respostas.length, 0);
  return [
    { etapa: 'S', nome: 'Socialização', descricao: `${d.perguntas.length} perguntas + ${mentorias} mentorias`, valor: d.perguntas.length + mentorias },
    { etapa: 'E', nome: 'Externalização', descricao: `${respostas} respostas + ${d.diario.length} registros no diário`, valor: respostas + d.diario.length },
    { etapa: 'C', nome: 'Combinação', descricao: `${d.documentos.length} documentos na base`, valor: d.documentos.length },
    { etapa: 'I', nome: 'Internalização', descricao: `${d.progresso.length} módulos concluídos`, valor: d.progresso.length },
  ];
}

export function documentosUltimos30Dias(d: Dados): Documento[] {
  const limite = Date.now() - 30 * 86400000;
  return d.documentos.filter((doc) => new Date(doc.criadoEm).getTime() >= limite);
}

export function perguntasSemResposta(d: Dados) {
  return d.perguntas.filter((p) => p.respostas.length === 0);
}

/** Tempo médio (em horas) entre a pergunta e a primeira resposta. */
export function tempoMedioPrimeiraResposta(d: Dados): number | null {
  const tempos = d.perguntas
    .filter((p) => p.respostas.length > 0)
    .map((p) => {
      const primeira = Math.min(...p.respostas.map((r) => new Date(r.criadaEm).getTime()));
      return (primeira - new Date(p.criadaEm).getTime()) / 3600000;
    })
    .filter((h) => h >= 0);
  if (!tempos.length) return null;
  return tempos.reduce((a, b) => a + b, 0) / tempos.length;
}

export function documentosMaisUteis(d: Dados, limite = 5) {
  return [...d.documentos]
    .map((doc) => ({ doc, saldo: doc.votosUteis.length - doc.votosNaoUteis.length }))
    .sort((a, b) => b.saldo - a.saldo || b.doc.votosUteis.length - a.doc.votosUteis.length)
    .slice(0, limite);
}

export interface Lacuna {
  tag: string;
  perguntas: number;
  semResposta: number;
  documentos: number;
}

/** Tags com muitas perguntas e poucos documentos. */
export function lacunasDeConhecimento(d: Dados): Lacuna[] {
  const mapa = new Map<string, Lacuna>();
  for (const p of d.perguntas) {
    for (const tag of p.tags) {
      const l = mapa.get(tag) ?? { tag, perguntas: 0, semResposta: 0, documentos: 0 };
      l.perguntas++;
      if (!p.respostas.length) l.semResposta++;
      mapa.set(tag, l);
    }
  }
  for (const l of mapa.values()) {
    l.documentos = d.documentos.filter((doc) => doc.tags.includes(l.tag)).length;
  }
  return Array.from(mapa.values())
    .filter((l) => l.perguntas >= 2 && l.documentos < l.perguntas)
    .sort((a, b) => b.perguntas - b.documentos - (a.perguntas - a.documentos) || b.semResposta - a.semResposta);
}

export interface Risco {
  competencia: string;
  pessoa: Colaborador;
  documentos: number;
}

/** Competências dominadas por apenas uma pessoa (especialistas e gestores). */
export function riscoPerdaConhecimento(d: Dados): Risco[] {
  const mapa = new Map<string, Colaborador[]>();
  for (const c of d.colaboradores.filter((c) => c.perfil !== 'novo')) {
    for (const comp of c.competencias) {
      mapa.set(comp, [...(mapa.get(comp) ?? []), c]);
    }
  }
  return Array.from(mapa.entries())
    .filter(([, pessoas]) => pessoas.length === 1)
    .map(([competencia, pessoas]) => {
      const chave = competencia.toLowerCase().split(' (')[0];
      const documentos = d.documentos.filter(
        (doc) => doc.tags.some((t) => t.includes(chave) || chave.includes(t)) || doc.titulo.toLowerCase().includes(chave),
      ).length;
      return { competencia, pessoa: pessoas[0], documentos };
    })
    .sort((a, b) => a.documentos - b.documentos || a.competencia.localeCompare(b.competencia));
}

/** Todas as competências com as pessoas que as dominam (para o mapa). */
export function mapaCompetencias(d: Dados) {
  const mapa = new Map<string, Colaborador[]>();
  for (const c of d.colaboradores.filter((c) => c.perfil !== 'novo')) {
    for (const comp of c.competencias) mapa.set(comp, [...(mapa.get(comp) ?? []), c]);
  }
  return mapa;
}
