set -e
cd "$(dirname "$0")"

sudo systemctl start docker
sudo systemd-inhibit --what=sleep:idle:handle-lid-switch --why="Acorn running" sh -c 'docker compose up --build'
