#!/usr/bin/env bash
# One-time preparation of a fresh Ubuntu 24.04 server (Hetzner CX33) for the
# Nexus Edge site and demo. Run as root:  bash server-setup.sh
# What it does: system updates and automatic security updates, a firewall
# (SSH, HTTP, HTTPS only), fail2ban for SSH, a 4 GB swap file, Docker
# (the official repository), the deploy user `nexus` (in the docker group,
# your SSH key copied from root), the base directory and the deploy key for
# GitHub (printed at the end - add it to the three repositories as a
# read-only deploy key).
set -euo pipefail

DEPLOY_USER=nexus
BASE_DIR=/opt/nexus-edge

apt-get update
DEBIAN_FRONTEND=noninteractive apt-get -y upgrade
DEBIAN_FRONTEND=noninteractive apt-get -y install ca-certificates curl git ufw fail2ban unattended-upgrades
dpkg-reconfigure -f noninteractive unattended-upgrades

# firewall: SSH, HTTP, HTTPS (HTTP/3 too)
ufw default deny incoming
ufw default allow outgoing
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 443/udp
ufw --force enable
systemctl enable --now fail2ban

# swap - headroom for builds and the databases
if ! swapon --show | grep -q /swapfile; then
  fallocate -l 4G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

# Docker (the official repository)
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" > /etc/apt/sources.list.d/docker.list
apt-get update
DEBIAN_FRONTEND=noninteractive apt-get -y install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
# Docker's own log rotation - the containers' logs never fill the disk
cat > /etc/docker/daemon.json <<'JSON'
{ "log-driver": "json-file", "log-opts": { "max-size": "20m", "max-file": "5" } }
JSON
systemctl restart docker

# the deploy user
if ! id "$DEPLOY_USER" >/dev/null 2>&1; then
  adduser --disabled-password --gecos "" "$DEPLOY_USER"
fi
usermod -aG docker "$DEPLOY_USER"
install -d -m 700 -o "$DEPLOY_USER" -g "$DEPLOY_USER" "/home/$DEPLOY_USER/.ssh"
if [ -f /root/.ssh/authorized_keys ]; then
  install -m 600 -o "$DEPLOY_USER" -g "$DEPLOY_USER" /root/.ssh/authorized_keys "/home/$DEPLOY_USER/.ssh/authorized_keys"
fi
install -d -o "$DEPLOY_USER" -g "$DEPLOY_USER" "$BASE_DIR"

# the GitHub deploy key (read-only access to the repositories)
if [ ! -f "/home/$DEPLOY_USER/.ssh/id_ed25519" ]; then
  sudo -u "$DEPLOY_USER" ssh-keygen -t ed25519 -N "" -C "nexus-edge-deploy@$(hostname)" -f "/home/$DEPLOY_USER/.ssh/id_ed25519"
fi
sudo -u "$DEPLOY_USER" sh -c 'ssh-keyscan github.com >> ~/.ssh/known_hosts 2>/dev/null'

echo
echo "Done. Add this key as a read-only Deploy key to the three GitHub repositories:"
cat "/home/$DEPLOY_USER/.ssh/id_ed25519.pub"
echo
echo "Then, as $DEPLOY_USER: copy deploy.env.example to $BASE_DIR/deploy.env, fill it in, run deploy.sh."
