'use client';

import { useState, useCallback } from 'react';
import { format } from 'sql-formatter';
import { useDropzone } from 'react-dropzone';
import { useSqlite } from './use-sqlite';
import { ResultSet } from './result-set';
import { Instructions } from './instructions';
import { SqlEditor } from './sql-editor';

let defaultQuery =
  'SELECT id, date, TEXT, likes, retweets, CAST(likes AS INTEGER) + CAST(retweets AS INTEGER) AS engagement FROM tweets WHERE is_retweet = FALSE AND is_reply = FALSE ORDER BY engagement DESC LIMIT 10;';
try {
  defaultQuery = format(defaultQuery, {
    language: 'postgresql',
    uppercase: true,
  });
} catch {
  // use unformatted query
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
      {children}
    </h2>
  );
}

export function TwitterSqliteClient() {
  const [queryDraft, setQueryDraft] = useState(defaultQuery);
  const [loadedFile, setLoadedFile] = useState<string | null>(null);

  const { schemaResultSet, queryResultSet, loading, error, setQuery, setDB } =
    useSqlite(defaultQuery);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setQuery('SELECT 1;');
      const dbFile = acceptedFiles[0];
      setLoadedFile(`${dbFile.name} (${(dbFile.size / 1024).toFixed(0)} KB)`);
      const reader = new FileReader();
      reader.onload = () => {
        setDB(reader.result as ArrayBuffer);
      };
      reader.readAsArrayBuffer(dbFile);
    },
    [setQuery, setDB],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-5 space-y-2">
        <p className="text-sm font-medium text-red-800">
          Something went wrong — try refreshing the page.
        </p>
        <pre className="text-xs text-red-600 whitespace-pre-wrap">{error}</pre>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <Instructions />

      <section className="space-y-3">
        <SectionLabel>Database</SectionLabel>
        <div
          {...getRootProps()}
          className={`cursor-pointer rounded-lg border border-dashed p-5 text-center text-sm transition ${
            isDragActive
              ? 'border-slate-500 bg-slate-100 text-slate-700'
              : 'border-slate-300 text-slate-400 hover:border-slate-400 hover:text-slate-500'
          }`}
        >
          <input {...getInputProps()} />
          {isDragActive
            ? 'Drop to load…'
            : 'Drop a SQLite file here or click to browse'}
        </div>
        {loadedFile && (
          <p className="text-xs text-slate-500">Loaded: {loadedFile}</p>
        )}
      </section>

      <section className="space-y-3">
        <SectionLabel>Query</SectionLabel>
        <SqlEditor value={queryDraft} onChange={setQueryDraft} />
        <div className="flex gap-2">
          <button
            className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
            onClick={() => setQuery(queryDraft)}
          >
            Run query
          </button>
          <button
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
            onClick={() => {
              try {
                setQueryDraft(
                  format(queryDraft, {
                    language: 'postgresql',
                    uppercase: true,
                  }),
                );
              } catch {
                // ignore format errors
              }
            }}
          >
            Format
          </button>
        </div>
      </section>

      {((schemaResultSet?.length ?? 0) > 0 ||
        (queryResultSet?.length ?? 0) > 0) && (
        <section className="space-y-4">
          <SectionLabel>Results</SectionLabel>
          <ResultSet resultSet={schemaResultSet} label="Schema" />
          <ResultSet resultSet={queryResultSet} />
        </section>
      )}
    </div>
  );
}
