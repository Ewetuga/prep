export default function Table({ columns, rows, rowKey = 'id' }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-white">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-surface-soft text-xs uppercase tracking-wide text-ink-muted">
          <tr>{columns.map((c) => <th key={c.key} className="px-4 py-3 font-semibold">{c.header}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r[rowKey]} className="hover:bg-surface-soft">
              {columns.map((c) => <td key={c.key} className="px-4 py-3">{c.render ? c.render(r) : r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
