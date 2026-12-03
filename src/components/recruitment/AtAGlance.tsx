export interface GlanceRow {
  label: string;
  value: React.ReactNode;
  /** Where the value is printed, e.g. "p. 3". */
  ref?: string;
}

/** Key facts from the notice, each with the page it is printed on. Server-rendered. */
export default function AtAGlance({ rows, source }: { rows: GlanceRow[]; source: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
      <table className="w-full text-sm">
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-gray-100 last:border-0 align-top">
              <th scope="row" className="text-left font-semibold text-gray-600 p-3 w-[34%] sm:w-[28%]">
                {r.label}
              </th>
              <td className="p-3 text-gray-900">
                {r.value}
                {r.ref && <span className="ml-1 text-xs text-gray-500 whitespace-nowrap">({r.ref})</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p data-shared="source" className="px-3 py-2 bg-gray-50 text-xs text-gray-500">{source}</p>
    </div>
  );
}
