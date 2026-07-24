#!/bin/bash
cd "$(dirname "$0")"
echo "=============================="
echo "  🚀 Lancement du site..."
echo "=============================="
echo ""
npm run dev &
sleep 4
open http://localhost:3000
wait
