import Fuse from 'fuse.js';
import type { Colaborador, Documento, Pergunta } from '../types';

export function buscarDocumentos(docs: Documento[], termo: string): Documento[] {
  if (!termo.trim()) return docs;
  const fuse = new Fuse(docs, {
    keys: [
      { name: 'titulo', weight: 3 },
      { name: 'tags', weight: 2 },
      { name: 'categoria', weight: 1 },
      { name: 'conteudo', weight: 1 },
    ],
    threshold: 0.38,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
  return fuse.search(termo).map((r) => r.item);
}

export function buscarPessoas(pessoas: Colaborador[], termo: string): Colaborador[] {
  if (!termo.trim()) return pessoas;
  const fuse = new Fuse(pessoas, {
    keys: [
      { name: 'competencias', weight: 3 },
      { name: 'nome', weight: 2 },
      { name: 'cargo', weight: 1 },
      { name: 'area', weight: 1 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
  });
  return fuse.search(termo).map((r) => r.item);
}

export function buscarPerguntas(perguntas: Pergunta[], termo: string): Pergunta[] {
  if (!termo.trim()) return perguntas;
  const fuse = new Fuse(perguntas, {
    keys: [
      { name: 'titulo', weight: 3 },
      { name: 'tags', weight: 2 },
      { name: 'descricao', weight: 1 },
    ],
    threshold: 0.38,
    ignoreLocation: true,
  });
  return fuse.search(termo).map((r) => r.item);
}

/** Converte "a, b ,c" em ['a','b','c'] (minúsculas, sem duplicadas). */
export function parseTags(texto: string): string[] {
  return Array.from(
    new Set(
      texto
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
    ),
  );
}
