#!/usr/bin/env bash
# Compile le site pour elamelcpmc.com et le publie sur le VPS (hôte SSH "faapac-vps").
# Seul le dossier /var/www/elamel-cpmc est modifié : les autres sites du serveur ne sont pas touchés.
set -euo pipefail

HOST="${DEPLOY_HOST:-faapac-vps}"
REMOTE_DIR="/var/www/elamel-cpmc"

cd "$(dirname "$0")/.."
BASE_PATH=/ VITE_SITE_URL="${VITE_SITE_URL:-https://elamelcpmc.com}" npm run build

ssh "$HOST" "mkdir -p $REMOTE_DIR"
rsync -az --delete dist/ "$HOST:$REMOTE_DIR/"
ssh "$HOST" "chown -R root:root $REMOTE_DIR && chmod -R u=rwX,go=rX $REMOTE_DIR"
echo "✓ Publié sur $HOST:$REMOTE_DIR"
