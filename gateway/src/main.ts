import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloGateway, IntrospectAndCompose } from '@apollo/gateway';
import 'reflect-metadata';

const PORT = process.env.PORT || 4000;

const app = express();
app.use(cors());
app.use(express.json());

const gateway = new ApolloGateway({
  supergraphSdl: new IntrospectAndCompose({
    subgraphs: [
      { name: 'auth', url: process.env.AUTH_SERVICE_URL || 'http://auth-service:3001/graphql' },
      { name: 'vehicle', url: process.env.VEHICLE_SERVICE_URL || 'http://vehicle-service:3002/graphql' },
      { name: 'traffic', url: process.env.TRAFFIC_SERVICE_URL || 'http://traffic-service:3003/graphql' },
      { name: 'incident', url: process.env.INCIDENT_SERVICE_URL || 'http://incident-service:3004/graphql' },
      { name: 'notification', url: process.env.NOTIFICATION_SERVICE_URL || 'http://notification-service:3005/graphql' },
    ],
  }),
});

async function startServer() {
  const server = new ApolloServer({ gateway, context: async ({ req }) => ({ user: req.user }) });
  await server.start();
  app.use('/graphql', expressMiddleware(server, { context: async ({ req }) => ({ req }) }));
  app.listen(PORT, () => console.log(`Gateway running on port ${PORT}`));
}

startServer().catch(err => console.error(err));
