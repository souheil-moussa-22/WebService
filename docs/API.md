# API Documentation

## GraphQL Queries and Mutations

### Auth Service

#### Mutations
- `register(input: RegisterInput!): AuthResponse`
- `login(input: LoginInput!): AuthResponse`

#### Queries
- `currentUser: User`

### Vehicle Service

#### Mutations
- `createVehicle(input: CreateVehicleInput!): Vehicle`
- `addVehiclePosition(input: AddPositionInput!): VehiclePosition`

#### Queries
- `vehicles: [Vehicle!]!`
- `vehicleById(id: ID!): Vehicle!`
- `vehicleHistory(vehicleId: ID!): [VehiclePosition!]!`

### Traffic Service

#### Mutations
- `createTrafficZone(input: CreateTrafficZoneInput!): TrafficZone`
- `updateTrafficLevel(input: UpdateTrafficLevelInput!): TrafficZone`

#### Queries
- `trafficZones: [TrafficZone!]!`
- `trafficZoneById(id: ID!): TrafficZone!`

### Incident Service

#### Mutations
- `createIncident(input: CreateIncidentInput!): Incident`
- `updateIncident(input: UpdateIncidentInput!): Incident`

#### Queries
- `incidents: [Incident!]!`
- `incidentById(id: ID!): Incident!`
- `activeIncidents: [Incident!]!`

### Notification Service

#### Mutations
- `markNotificationAsRead(id: ID!): Notification`
- `deleteNotification(id: ID!): Notification`

#### Queries
- `userNotifications(userId: ID!): [Notification!]!`
