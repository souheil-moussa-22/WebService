import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { IncidentService } from './incident.service';
import { Incident } from './entities/incident.entity';
import { CreateIncidentInput } from './dto/create-incident.input';
import { FilterIncidentInput } from './dto/filter-incident.input';

@Resolver(() => Incident)
export class IncidentResolver {
  constructor(private incidentService: IncidentService) {}

  @Mutation(() => Incident)
  async createIncident(@Args('input') input: CreateIncidentInput): Promise<Incident> {
    return this.incidentService.createIncident(input);
  }

  @Query(() => [Incident])
  async incidents(@Args('filter', { nullable: true }) filter?: FilterIncidentInput): Promise<Incident[]> {
    return this.incidentService.findAll(filter);
  }

  @Mutation(() => Incident)
  async updateIncidentStatus(
    @Args('id', { type: () => ID }) id: string,
    @Args('status') status: string,
  ): Promise<Incident> {
    return this.incidentService.updateStatus(id, status);
  }
}
