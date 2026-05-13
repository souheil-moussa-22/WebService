#!/bin/bash
set -e

echo "Deploying Smart Urban Traffic Management Platform..."

# Start Docker containers
docker-compose up -d

echo "Deployment completed!"
echo "Frontend: http://localhost:3000"
echo "Gateway: http://localhost:4000/graphql"
