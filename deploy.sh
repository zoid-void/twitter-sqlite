#!/bin/sh
set -e

if [ -z "$WAKU_PUBLIC_TWITTER_USERNAME" ] && ! grep -q WAKU_PUBLIC_TWITTER_USERNAME .env 2>/dev/null; then
  echo "Error: WAKU_PUBLIC_TWITTER_USERNAME is not set. Add it to .env or export it." >&2
  exit 1
fi

CLOUDFLARE=1 npm run build
wrangler deploy
