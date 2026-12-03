import type { ReactNode } from 'react';
import Link from 'next/link';

// Renders the Markdown subset used by the research reports (content/research/*.md):
// "## " headings, paragraphs, "- " and "1. " lists, tables, **bold**, *italic*, `code` and [links](url).

function inline(text: string, keyBase = ''): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    const key = `${keyBase}${i++}`;
    if (t.startsWith('**')) out.push(<strong key={key}>{inline(t.slice(2, -2), `${key}-`)}</strong>);
    else if (t.startsWith('`')) out.push(<code key={key} className="rounded bg-bg-soft px-1 py-0.5 text-[0.9em]">{t.slice(1, -1)}</code>);
    else if (t.startsWith('[')) {
      const lm = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
      const href = lm[2]!;
      const isPage = href.startsWith('/') && !/\.\w{2,4}$/.test(href);
      out.push(
        isPage ? (
          <Link key={key} href={href} className="text-blue-deep">{lm[1]}</Link>
        ) : (
          <a key={key} href={href} className="text-blue-deep">{lm[1]}</a>
        ),
      );
    } else out.push(<em key={key}>{t.slice(1, -1)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export default function ResearchDocument({ source }: { source: string }) {
  const lines = source.split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  let k = 0;
  while (i < lines.length) {
    const line = lines[i]!.trim();
    if (!line) {
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      blocks.push(<h2 key={k++} className="mt-12 font-heading text-[22px] font-semibold">{inline(line.slice(3))}</h2>);
      i++;
    } else if (line.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i]!.trim().startsWith('|')) {
        const r = lines[i]!.trim();
        if (!/^\|[\s:|-]+\|$/.test(r)) rows.push(cells(r));
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={k++} className="mt-4 overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line bg-bg-soft text-left text-xs uppercase text-gray-soft">
                {head!.map((c, j) => (
                  <th key={j} className="px-4 py-3 font-semibold">{inline(c)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri} className="border-b border-line last:border-0">
                  {r.map((c, j) => (
                    <td key={j} className="px-4 py-3 tabular-nums text-ink/90">{inline(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
    } else if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i]!.trim())) {
        items.push(lines[i]!.trim().replace(/^(- |\d+\. )/, ''));
        i++;
      }
      const Tag = ordered ? 'ol' : 'ul';
      blocks.push(
        <Tag key={k++} className={`mt-3 space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90 ${ordered ? 'list-decimal' : 'list-disc'}`}>
          {items.map((it, j) => (
            <li key={j}>{inline(it)}</li>
          ))}
        </Tag>,
      );
    } else {
      const para: string[] = [];
      while (i < lines.length && lines[i]!.trim() && !/^(## |\||- |\d+\. )/.test(lines[i]!.trim())) {
        para.push(lines[i]!.trim());
        i++;
      }
      const text = para.join(' ');
      const note = text.startsWith('*') && text.endsWith('*') && !text.startsWith('**');
      blocks.push(
        <p key={k++} className={note ? 'mt-10 text-sm italic text-gray' : 'mt-4 text-[15px] leading-relaxed text-ink/90'}>
          {inline(text)}
        </p>,
      );
    }
  }
  return <>{blocks}</>;
}
