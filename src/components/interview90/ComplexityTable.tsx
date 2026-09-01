interface Row {
  approach: string;
  time: string;
  space: string;
  whenToUse: string;
}

/** Brute force vs optimal comparison table. */
export function ComplexityTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[560px] text-sm">
        <caption className="sr-only">Complexity comparison of the approaches</caption>
        <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3">Approach</th>
            <th scope="col" className="px-4 py-3">Time</th>
            <th scope="col" className="px-4 py-3">Space</th>
            <th scope="col" className="px-4 py-3">When to use</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r) => (
            <tr key={r.approach} className="align-top">
              <td className="px-4 py-3 font-semibold text-foreground">{r.approach}</td>
              <td className="px-4 py-3 font-mono text-xs text-foreground">{r.time}</td>
              <td className="px-4 py-3 font-mono text-xs text-foreground">{r.space}</td>
              <td className="px-4 py-3 text-muted-foreground">{r.whenToUse}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplexityTable;
