# Architecture

## Smart Urban Traffic Management Platform

### Overview
A microservices-based platform for real-time traffic monitoring and management using GraphQL APIs.

### Services

#### 1. Auth Service (Port 3001)
- User authentication and authorization
- JWT token generation and validation
- Role-based access control (ADMIN, OPERATOR)

#### 2. Vehicle Service (Port 3002)
- Vehicle registration and management
- Real-time vehicle position tracking
- Vehicle history and analytics

#### 3. Traffic Service (Port 3003)
- Traffic zone management
- Traffic level monitoring (LOW, MEDIUM, HIGH)
- Automated traffic analysis

#### 4. Incident Service (Port 3004)
- Incident reporting and tracking
- Incident types: ACCIDENT, CONSTRUCTION, CONGESTION, EVENT, WEATHER
- Incident lifecycle management

#### 5. Notification Service (Port 3005)
- User notification system
- Alert and warning delivery
- Notification tracking

#### 6. API Gateway (Port 4000)
- GraphQL API gateway using Apollo Federation
- Unified interface for all services
- Request routing and authentication

#### 7. Frontend (Port 3000)
- Next.js-based web application
- Real-time dashboard
- Traffic monitoring interface

### Database
- PostgreSQL 15 Alpine
- Separate databases for each service

### Technology Stack
- **Framework**: NestJS, Next.js
- **API**: GraphQL (Apollo)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT with Passport
- **Containerization**: Docker
