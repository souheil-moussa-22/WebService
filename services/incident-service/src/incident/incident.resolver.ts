import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { IncidentService } from './incident.service';
import { Incident } from './entities/incident.entity';
import { CreateIncidentInput } from './dto/create-incident.input';
import { UpdateIncidentInput } from './dto/update-incident.input';

@Resolver(() => Incident)
export class IncidentResolver {
  constructor(private incidentService: IncidentService) {}

  @Mutation(() => Incident)
  async createIncident(@Args('input') input: CreateIncidentInput): Promise<Incident> {
    return this.incidentService.createIncident(input);
  }

  @Query(() => [Incident])
  async incidents(): Promise<Incident[]> {
    return this.incidentService.findAll();
  }

  @Query(() => Incident)
  async incidentById(@Args('id', { type: () => ID }) id: string): Promise<Incident> {
    return this.incidentService.findById(id);
  }

  @Mutation(() => Incident)
  async updateIncident(@Args('input') input: UpdateIncidentInput): Promise<Incident> {
    return this.incidentService.updateIncident(input);
  }

  @Query(() => [Incident])
  async activeIncidents(): Promise<Incident[]> {
    return this.incidentService.getActiveIncidents();
  }
}
