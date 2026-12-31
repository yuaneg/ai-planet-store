#!/usr/bin/env bash
# 一键重新构建并发布到日本云主机 (aixingqiu.duckdns.org)
# 用法: bash scripts/deploy.sh
set -euo pipefail

HOST="${VPS_HOST:-root@118.194.229.225}"
PORT="${VPS_PORT:-22}"
REMOTE_DIR="/var/www/ai-planet"

echo "1/3 正在构建生产包..."
pnpm run build

echo "2/3 正在打包 dist/..."
TMP_TAR="/tmp/ai-planet-dist.tar.gz"
tar -czf "$TMP_TAR" -C dist .

echo "3/3 正在上传并发布到 ${HOST}:${REMOTE_DIR} ..."
scp -P "$PORT" "$TMP_TAR" "${HOST}:/tmp/ai-planet-dist.tar.gz"
ssh -p "$PORT" "$HOST" "mkdir -p ${REMOTE_DIR} && rm -rf ${REMOTE_DIR}/* && tar -xzf /tmp/ai-planet-dist.tar.gz -C ${REMOTE_DIR} && rm -f /tmp/ai-planet-dist.tar.gz && chown -R nginx:nginx ${REMOTE_DIR} && chmod -R 755 ${REMOTE_DIR}"
rm -f "$TMP_TAR"

echo "✅ 发布完成：https://aixingqiu.duckdns.org/"
