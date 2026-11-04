#!/usr/bin/env bash
# One-time preparation of a fresh Ubuntu 24.04 server (any KVM VPS; chosen - Contabo Cloud VPS 4) for the
# Nexus Edge site and demo. Run as root:  bash server-setup.sh
# What it does: system updates and automatic security updates, a firewall
# (SSH, HTTP, HTTPS only), fail2ban for SSH, a 4 GB swap file, Docker
# (the official repository), the deploy user `nexus` (in the docker group,
# your SSH key copied from root), the base directory and the deploy keys for
# GitHub - one per repository (printed at the end - add each to its repository
# as a read-only deploy key).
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

# the GitHub deploy keys - one per repository (GitHub accepts a deploy key in one repository only), each
# behind its own SSH host alias: deploy.env's *_REPO use git@github-<alias>:owner/repo.git
DEPLOY_KEYS="core aquarium tech"
SSH_CONFIG="/home/$DEPLOY_USER/.ssh/config"
for name in $DEPLOY_KEYS; do
  key="/home/$DEPLOY_USER/.ssh/deploy_$name"
  [ -f "$key" ] || sudo -u "$DEPLOY_USER" ssh-keygen -q -t ed25519 -N "" -C "nexus-edge-deploy-$name@$(hostname)" -f "$key"
  if ! grep -qs "^Host github-$name\$" "$SSH_CONFIG"; then
    printf 'Host github-%s\n  HostName github.com\n  User git\n  IdentityFile %s\n  IdentitiesOnly yes\n\n' "$name" "$key" >> "$SSH_CONFIG"
  fi
done
chown "$DEPLOY_USER:$DEPLOY_USER" "$SSH_CONFIG"
chmod 600 "$SSH_CONFIG"
sudo -u "$DEPLOY_USER" sh -c 'ssh-keyscan github.com >> ~/.ssh/known_hosts 2>/dev/null'

echo
echo "Done. Add each key as a read-only Deploy key to its GitHub repository (Settings -> Deploy keys):"
for name in $DEPLOY_KEYS; do
  echo "- $name:"
  cat "/home/$DEPLOY_USER/.ssh/deploy_$name.pub"
done
echo
echo "Then, as $DEPLOY_USER: copy deploy.env.example to $BASE_DIR/deploy.env, fill it in, run deploy.sh."
