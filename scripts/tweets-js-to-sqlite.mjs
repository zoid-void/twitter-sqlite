import fs from 'node:fs';
import initSqlJs from 'sql.js';

const inputPath = process.argv[2] ?? 'tweets.js';
const outputPath = process.argv[3] ?? 'tweets.db';

const SQL = await initSqlJs();

const raw = fs.readFileSync(inputPath, 'utf8');
const json = raw.replace(/^\s*window\.YTD\.tweets\.part0\s*=\s*/, '').replace(/;\s*$/, '').trim();
const arr = JSON.parse(json);

const db = new SQL.Database();

db.exec(`
  CREATE TABLE "tweets"(
    "id" TEXT,
    "date" TEXT,
    "text" TEXT,
    "likes" TEXT,
    "retweets" TEXT,
    "has_media" TEXT,
    "is_reply" TEXT,
    "is_retweet" TEXT
  );
`);

const stmt = db.prepare(
  'INSERT INTO tweets (id, date, text, likes, retweets, has_media, is_reply, is_retweet) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
);

function toDate(createdAt) {
  const d = new Date(createdAt);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().replace('.000Z', 'Z');
}

db.exec('BEGIN TRANSACTION');

for (const item of arr) {
  const t = item?.tweet;
  if (!t) continue;

  const fullText = t.full_text ?? t.text ?? '';
  const hasMedia =
    Boolean(t.entities?.media?.length) ||
    Boolean(t.extended_entities?.media?.length);
  const isReply = Boolean(t.in_reply_to_status_id_str);
  const isRetweet = fullText.startsWith('RT @');

  stmt.run([
    t.id_str ?? null,
    toDate(t.created_at),
    fullText,
    String(t.favorite_count ?? '0'),
    String(t.retweet_count ?? '0'),
    hasMedia ? '1' : '0',
    isReply ? '1' : '0',
    isRetweet ? '1' : '0',
  ]);
}

db.exec('COMMIT');
stmt.free();

const out = db.export();
fs.writeFileSync(outputPath, Buffer.from(out));
db.close();

console.log(`Wrote ${arr.length} tweets to ${outputPath}`);
