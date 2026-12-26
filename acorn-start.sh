set -e
cd "$(dirname "$0")"

case "${1:-}" in
  -dev)
    sudo systemctl start postgresql
    source .venv/bin/activate
    python -m acorn
    ;;
  "")
    sudo systemctl start docker
    sudo systemd-inhibit --what=sleep:idle:handle-lid-switch --why="Acorn running" \
      docker compose up --build
    ;;
  *)
    echo "Usage: $0 [-dev]" >&2
    exit 1
    ;;
esac