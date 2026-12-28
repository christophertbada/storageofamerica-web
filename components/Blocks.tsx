import type { Block } from '../lib/content-pages';

// Renders carried-over page copy. Inline HTML here comes only from our own export of the old site.
export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === 'h2' || b.t === 'h3' || b.t === 'p') {
          if (b.t === 'h2') return <h2 key={i}>{b.x}</h2>;
          if (b.t === 'h3') return <h3 key={i}>{b.x}</h3>;
          return <p key={i} dangerouslySetInnerHTML={{ __html: b.x }} />;
        }
        if (b.t === 'ul' || b.t === 'ol') {
          const L = b.t;
          return <L key={i}>{b.items.map((it, j) => <li key={j} dangerouslySetInnerHTML={{ __html: it }} />)}</L>;
        }
        if (b.t !== 'table') return null;
        return (
          <div key={i} className="table-wrap"><table>
            <thead><tr>{b.rows[0].map((c, j) => <th key={j}>{c}</th>)}</tr></thead>
            <tbody>{b.rows.slice(1).map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody>
          </table></div>
        );
      })}
    </>
  );
}
