import { TwitterSqliteClient } from '../../../components/sql/twitter-sqlite-client';

export default function TwitterSqlitePage() {
  return (
    <>
      <title>Twitter SQLite</title>
      <TwitterSqliteClient />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
