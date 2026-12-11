#!/usr/bin/env bash
set -euo pipefail

if ! command -v ollama >/dev/null 2>&1; then
  printf 'Install Ollama first, then run this launcher again.\n' >&2
  exit 1
fi

printf 'Paste the HTTPS workshop URL: ' >&2
if ! IFS= read -r workshop_url; then
  printf '\nA workshop URL is required.\n' >&2
  exit 2
fi

# Ollama expects an origin, so remove any path, query, or fragment.
url_pattern='^[Hh][Tt][Tt][Pp][Ss]://([A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+)([/?#].*)?$'
if [[ ! "$workshop_url" =~ $url_pattern ]]; then
  printf 'Enter the HTTPS URL shown in the workshop page address bar.\n' >&2
  exit 2
fi
hostname=$(printf '%s' "${BASH_REMATCH[1]}" | tr '[:upper:]' '[:lower:]')

export OLLAMA_ORIGINS="https://$hostname"
export OLLAMA_HOST="127.0.0.1:11434"
printf 'Starting Ollama at http://%s for %s.\n' "$OLLAMA_HOST" "$OLLAMA_ORIGINS"
exec ollama serve
