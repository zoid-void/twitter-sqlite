import { TwitterSqliteClient } from '../components/sql/twitter-sqlite-client';

export default function HomePage() {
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
