/**
 * Conversor de Markdown simples (sem dependências).
 * Suporta: títulos, parágrafos, listas, checklists, citações, tabelas,
 * negrito, itálico, código inline e links. O HTML de entrada é sempre escapado.
 */

function escapar(t: string): string {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function inline(t: string): string {
  let s = escapar(t);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, texto: string, url: string) => {
    const seguro = /^(https?:|\/|#)/.test(url) ? url : '#';
    const externo = /^https?:/.test(seguro);
    return `<a href="${seguro}"${externo ? ' target="_blank" rel="noopener noreferrer"' : ''}>${texto}</a>`;
  });
  return s;
}

export function markdownParaHtml(md: string): string {
  const linhas = md.replace(/\r\n/g, '\n').split('\n');
  const saida: string[] = [];
  let i = 0;

  while (i < linhas.length) {
    const linha = linhas[i];

    if (!linha.trim()) {
      i++;
      continue;
    }

    const titulo = /^(#{1,4})\s+(.*)$/.exec(linha);
    if (titulo) {
      const nivel = Math.min(titulo[1].length + 1, 5); // # vira h2 (h1 é o título da página)
      saida.push(`<h${nivel}>${inline(titulo[2])}</h${nivel}>`);
      i++;
      continue;
    }

    if (linha.startsWith('>')) {
      const bloco: string[] = [];
      while (i < linhas.length && linhas[i].startsWith('>')) {
        bloco.push(linhas[i].replace(/^>\s?/, ''));
        i++;
      }
      saida.push(`<blockquote>${inline(bloco.join(' '))}</blockquote>`);
      continue;
    }

    if (linha.trim().startsWith('|')) {
      const bloco: string[] = [];
      while (i < linhas.length && linhas[i].trim().startsWith('|')) {
        bloco.push(linhas[i].trim());
        i++;
      }
      const celulas = (l: string) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const [cab, ...resto] = bloco;
      const corpo = resto.filter((l) => !/^\|?\s*:?-{2,}/.test(l));
      saida.push(
        `<div class="tabela"><table><thead><tr>${celulas(cab).map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${corpo
          .map((l) => `<tr>${celulas(l).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`,
      );
      continue;
    }

    if (/^\s*[-*]\s+/.test(linha)) {
      const itens: string[] = [];
      while (i < linhas.length && /^\s*[-*]\s+/.test(linhas[i])) {
        const txt = linhas[i].replace(/^\s*[-*]\s+/, '');
        const check = /^\[( |x)\]\s+(.*)$/i.exec(txt);
        itens.push(
          check
            ? `<li class="check">${check[1].toLowerCase() === 'x' ? '☑' : '☐'} ${inline(check[2])}</li>`
            : `<li>${inline(txt)}</li>`,
        );
        i++;
      }
      saida.push(`<ul>${itens.join('')}</ul>`);
      continue;
    }

    if (/^\s*\d+[.)]\s+/.test(linha)) {
      const itens: string[] = [];
      while (i < linhas.length && /^\s*\d+[.)]\s+/.test(linhas[i])) {
        itens.push(`<li>${inline(linhas[i].replace(/^\s*\d+[.)]\s+/, ''))}</li>`);
        i++;
      }
      saida.push(`<ol>${itens.join('')}</ol>`);
      continue;
    }

    const paragrafo: string[] = [];
    while (
      i < linhas.length &&
      linhas[i].trim() &&
      !/^(#{1,4}\s|>|\s*[-*]\s+|\s*\d+[.)]\s+|\s*\|)/.test(linhas[i])
    ) {
      paragrafo.push(linhas[i]);
      i++;
    }
    saida.push(`<p>${inline(paragrafo.join(' '))}</p>`);
  }

  return saida.join('\n');
}

/** Remove marcações para gerar resumos em texto puro. */
export function markdownParaTexto(md: string): string {
  return md
    .replace(/[#>*`|]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/-{2,}/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
