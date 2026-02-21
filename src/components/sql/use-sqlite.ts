'use client';

import { useEffect, useRef, useState } from 'react';
import type { Database } from 'sql.js';

interface UseSqliteResult {
  schemaResultSet: any[] | null;
  queryResultSet: any[] | null;
  loading: boolean;
  error: string | null;
  setQuery: (query: string) => void;
  setDB: (buf: ArrayBuffer) => void;
}

const SCHEMA_QUERY = 'SELECT sql as Schema FROM sqlite_master';

export function useSqlite(initialQuery: string): UseSqliteResult {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [dbBuffer, setDBBuffer] = useState<ArrayBuffer | null>(null);
  const [schemaResultSet, setSchemaResultSet] = useState<any[] | null>(null);
  const [queryResultSet, setQueryResultSet] = useState<any[] | null>(null);
  const sqlRef = useRef<any>(null);
  const dbRef = useRef<Database | null>(null);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      try {
        if (!sqlRef.current) {
          const sqljs = await import('sql.js');
          const init = sqljs.default || sqljs;
          sqlRef.current = await init({
            locateFile: () => '/wasm/sql-wasm.wasm',
          });
        }

        let buffer = dbBuffer;
        if (!buffer) {
          const res = await fetch('/data/tweets_18_01_2026.db');
          buffer = await res.arrayBuffer();
        }

        if (cancelled) return;

        dbRef.current?.close();
        const db = new sqlRef.current.Database(new Uint8Array(buffer));
        dbRef.current = db;

        const schema = db.exec(SCHEMA_QUERY);
        const results = db.exec(query);

        if (!cancelled) {
          setSchemaResultSet(schema);
          setQueryResultSet(results);
          setError(null);
          setLoading(false);
        }
      } catch (e: any) {
        if (!cancelled) {
          setError(e?.message ?? 'Unknown error');
          setLoading(false);
        }
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [query, dbBuffer]);

  return {
    schemaResultSet,
    queryResultSet,
    loading,
    error,
    setQuery,
    setDB: setDBBuffer,
  };
}
