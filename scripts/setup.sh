#!/bin/bash
set -e

echo "Setting up Smart Urban Traffic Management Platform..."

# Install dependencies for all services
echo "Installing dependencies..."
cd ../services/auth-service && npm install && cd ../../
cd ../services/vehicle-service && npm install && cd ../../
cd ../services/traffic-service && npm install && cd ../../
cd ../services/incident-service && npm install && cd ../../
cd ../services/notification-service && npm install && cd ../../
cd ../gateway && npm install && cd ../
cd ../frontend && npm install && cd ../

echo "Setup completed!"
