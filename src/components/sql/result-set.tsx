'use client';

interface ResultSetProps {
  resultSet: any[] | null;
  label?: string;
}

const NOWRAP_COLUMNS = new Set(['id', 'date', 'likes', 'retweets', 'engagement']);

export function ResultSet({ resultSet, label }: ResultSetProps) {
  const first = resultSet?.[0];
  const columns = first?.columns ?? [];
  const values = first?.values ?? [];

  if (columns.length === 0) return null;

  return (
    <div className="space-y-2">
      {label && (
        <p className="text-xs font-medium text-slate-400">{label}</p>
      )}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80">
              {columns.map((col: string) => (
                <th
                  key={col}
                  className="px-4 py-2.5 text-left text-[11px] font-semibold tracking-wider text-slate-500 uppercase"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {values.map((cells: any[], rowIdx: number) => (
              <tr key={rowIdx} className="transition hover:bg-slate-50/50">
                {cells.map((cell: any, colIdx: number) => {
                  const colName = columns[colIdx]?.toLowerCase();
                  const shouldWrap = !NOWRAP_COLUMNS.has(colName);
                  return (
                    <td
                      key={colIdx}
                      className={`px-4 py-2 text-slate-700 ${
                        shouldWrap
                          ? 'max-w-md break-words whitespace-normal'
                          : 'whitespace-nowrap'
                      }`}
                    >
                      {colName === 'id' &&
                      import.meta.env.WAKU_PUBLIC_TWITTER_USERNAME ? (
                        <a
                          target="_blank"
                          rel="noreferrer"
                          href={`https://twitter.com/${import.meta.env.WAKU_PUBLIC_TWITTER_USERNAME}/status/${cell}`}
                          className="text-slate-800 underline underline-offset-2 decoration-slate-300 hover:decoration-slate-500"
                        >
                          {cell}
                        </a>
                      ) : (
                        String(cell ?? '')
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
