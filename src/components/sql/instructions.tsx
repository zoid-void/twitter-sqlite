'use client';

export function Instructions() {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-slate-600">
      <p>
        Query tweet data directly in the browser using{' '}
        <a
          href="https://sql.js.org/"
          target="_blank"
          rel="noreferrer"
          className="text-slate-800 underline underline-offset-2"
        >
          SQL.js
        </a>
        . Everything runs offline — nothing is uploaded.
      </p>

      <details className="group">
        <summary className="cursor-pointer select-none text-xs font-medium tracking-wide text-slate-500 uppercase transition hover:text-slate-700">
          How to use your own data
        </summary>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-500">
          <li>
            Export tweets via{' '}
            <a
              href="https://datasette.io/tools/twitter-to-sqlite"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              twitter-to-sqlite
            </a>{' '}
            or request your{' '}
            <a
              href="https://help.twitter.com/en/managing-your-account/how-to-download-your-twitter-archive"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              Twitter archive
            </a>
          </li>
          <li>Drop the SQLite file below</li>
          <li>
            For non-Twitter databases, change the query to{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              SELECT * FROM sqlite_master;
            </code>
          </li>
        </ul>
      </details>
    </div>
  );
}
