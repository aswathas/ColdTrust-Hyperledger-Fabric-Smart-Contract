#!/usr/bin/env bash
# Install Docker Engine natively inside WSL2 Ubuntu (no Docker Desktop needed).
# Usage: sudo bash scripts/install-docker.sh
set -euo pipefail

if [[ $EUID -ne 0 ]]; then
  echo "Run with sudo: sudo bash scripts/install-docker.sh" >&2
  exit 1
fi

REAL_USER="${SUDO_USER:-$USER}"

echo "==> Installing prerequisites"
apt-get update
apt-get install -y ca-certificates curl gnupg

echo "==> Adding Docker official apt repository"
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] \
  https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  > /etc/apt/sources.list.d/docker.list
apt-get update

echo "==> Installing Docker Engine + Compose plugin"
apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

echo "==> Enabling and starting docker service (systemd)"
systemctl enable docker
systemctl start docker

echo "==> Adding user '$REAL_USER' to docker group (avoids needing sudo for docker)"
usermod -aG docker "$REAL_USER"

echo "==> Verifying"
docker --version
docker compose version
docker run --rm hello-world

echo ""
echo "Docker installed successfully."
echo "NOTE: log out and back in (or run 'newgrp docker') so the docker group applies to your shell."
