# Twitter SQLite

Query your Twitter/X data with SQL — directly in the browser. Built with [Waku](https://waku.gg), [sql.js](https://sql.js.org/), and deployed on Cloudflare Workers.

**[Live demo →](https://twitter-sqlite.divyenduz.com)**

## Features

- Run SQL queries against your tweet archive in the browser
- Everything runs client-side — nothing is uploaded
- Drag & drop your own SQLite database file
- Pre-loaded with sample tweet data

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Using Your Own Data

1. [Request your Twitter archive](https://help.twitter.com/en/managing-your-account/how-to-download-your-twitter-archive) or use [twitter-to-sqlite](https://datasette.io/tools/twitter-to-sqlite)
2. If using the Twitter archive, convert `tweets.js` to SQLite:
   ```bash
   node scripts/tweets-js-to-sqlite.mjs path/to/tweets.js output.db
   ```
3. Drop the `.db` file onto the app

## Deployment

Deploys to Cloudflare Workers:

```bash
CLOUDFLARE=1 npm run build
wrangler deploy
```

Update the `routes` in `wrangler.jsonc` to use your own domain.

## License

[MIT](LICENSE)
