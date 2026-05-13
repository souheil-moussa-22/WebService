# Setup Guide

## Prerequisites
- Docker and Docker Compose
- Node.js 20+
- npm or yarn

## Quick Start

### 1. Clone Repository
```bash
git clone <repository-url>
cd WebService
```

### 2. Environment Setup
Create `.env` files for each service using `.env.example` templates.

### 3. Start Services
```bash
# Using Docker Compose
docker-compose up -d

# Or manually start each service
cd services/auth-service && npm install && npm start
```

### 4. Access Services
- Frontend: http://localhost:3000
- Gateway: http://localhost:4000/graphql
- Auth Service: http://localhost:3001/graphql
- Vehicle Service: http://localhost:3002/graphql
- Traffic Service: http://localhost:3003/graphql
- Incident Service: http://localhost:3004/graphql
- Notification Service: http://localhost:3005/graphql

## Database Migrations
```bash
cd services/<service-name>
npx prisma migrate dev --name init
```
