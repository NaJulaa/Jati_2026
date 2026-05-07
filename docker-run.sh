#!/usr/bin/env bash
set -euo pipefail

IMAGE_NAME="jati2026"
CONTAINER_NAME="jati2026-web"
HOST_PORT="${HOST_PORT:-8080}"
CONTAINER_PORT=80

cd "$(dirname "$0")"

echo "==> Building image ${IMAGE_NAME}..."
docker build -t "${IMAGE_NAME}" .

if docker ps -a --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
  echo "==> Removing existing container ${CONTAINER_NAME}..."
  docker rm -f "${CONTAINER_NAME}" >/dev/null
fi

echo "==> Starting container ${CONTAINER_NAME} on http://localhost:${HOST_PORT}..."
docker run -d \
  --name "${CONTAINER_NAME}" \
  -p "${HOST_PORT}:${CONTAINER_PORT}" \
  --restart unless-stopped \
  "${IMAGE_NAME}"

echo "==> Done. Access the app at http://localhost:${HOST_PORT}"
