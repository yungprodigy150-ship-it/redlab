// Minimal markdown -> HTML converter shared by the public build and the private content build.
export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function inline(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  out = out.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  return out;
}

function isTableRow(line) { return /^\s*\|/.test(line) && /\|\s*$/.test(line.trim()); }
function cells(line) { return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()); }

export function md(text) {
  const lines = text.split(/\r?\n/);
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) { i += 1; continue; }
    if (isTableRow(line)) {
      const rows = [];
      while (i < lines.length && isTableRow(lines[i])) { rows.push(cells(lines[i])); i += 1; }
      if (rows.length > 1 && rows[1].every((c) => /^:?-{3,}:?$/.test(c))) rows.splice(1, 1);
      const head = rows[0] || [];
      out.push('<div class="table-wrap"><table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
        rows.slice(1).map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    const h = t.match(/^(#{1,6})\s+(.*)$/);
    if (h) { const n = h[1].length; out.push(`<h${n}>${inline(h[2])}</h${n}>`); i += 1; continue; }
    if (/^---+$/.test(t)) { out.push('<hr>'); i += 1; continue; }
    const ul = t.match(/^\s*(?:\*|-)\s+(.*)$/);
    const ol = t.match(/^\s*\d+\.\s+(.*)$/);
    if (ul || ol) {
      const tag = ul ? 'ul' : 'ol';
      const items = [];
      while (i < lines.length) {
        const m = lines[i].trim().match(ul ? /^\s*(?:\*|-)\s+(.*)$/ : /^\s*\d+\.\s+(.*)$/);
        if (!m) break;
        items.push(`<li>${inline(m[1])}</li>`);
        i += 1;
      }
      out.push(`<${tag}>${items.join('')}</${tag}>`);
      continue;
    }
    const bq = t.match(/^>\s?(.*)$/);
    if (bq) { out.push(`<blockquote>${inline(bq[1])}</blockquote>`); i += 1; continue; }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|---+$|\s*(?:\*|-)\s|\s*\d+\.\s|>|\s*\|)/.test(lines[i])) {
      para.push(lines[i].trim()); i += 1;
    }
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`);
    else i += 1;
  }
  return out.join('\n');
}
