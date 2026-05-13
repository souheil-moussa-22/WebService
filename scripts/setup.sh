#!/bin/bash
set -e

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
echo "Setting up Smart Urban Traffic Management Platform..."

for service in auth-service vehicle-service traffic-service incident-service notification-service; do
  echo "Installing dependencies for $service..."
  cd "$REPO_ROOT/services/$service" && npm install
done

echo "Installing gateway dependencies..."
cd "$REPO_ROOT/gateway" && npm install

echo "Installing frontend dependencies..."
cd "$REPO_ROOT/frontend" && npm install

echo "Setup completed!"
echo ""
echo "Copy env files with:"
echo "  cp services/<service>/.env.example services/<service>/.env"
echo "  cp gateway/.env.example gateway/.env"
