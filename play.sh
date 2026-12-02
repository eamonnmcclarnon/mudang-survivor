#!/bin/bash
# ==============================================================================
# K-Shaman Survivors Launcher
# ==============================================================================

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

echo "=================================================="
echo "  만신: 령 서바이벌 (K-Shaman Survivors) Launching..."
echo "=================================================="

# Check if ruby is available for persistent web server
if command -v ruby >/dev/null 2>&1; then
  echo "Starting persistent game server at http://localhost:8080 ..."
  open "http://localhost:8080"
  exec ruby server.rb
else
  # Direct file open fallback
  echo "Opening index.html in browser..."
  open "$DIR/index.html"
fi
