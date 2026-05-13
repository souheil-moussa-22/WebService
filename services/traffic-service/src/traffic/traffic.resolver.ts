import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { TrafficService } from './traffic.service';
import { TrafficZone } from './entities/traffic-zone.entity';
import { CreateTrafficZoneInput } from './dto/create-traffic-zone.input';
import { UpdateTrafficLevelInput } from './dto/update-traffic-level.input';

@Resolver(() => TrafficZone)
export class TrafficResolver {
  constructor(private trafficService: TrafficService) {}

  @Mutation(() => TrafficZone)
  async createTrafficZone(@Args('input') input: CreateTrafficZoneInput): Promise<TrafficZone> {
    return this.trafficService.createTrafficZone(input);
  }

  @Query(() => [TrafficZone])
  async trafficZones(): Promise<TrafficZone[]> {
    return this.trafficService.findAll();
  }

  @Query(() => TrafficZone)
  async trafficZoneById(@Args('id', { type: () => ID }) id: string): Promise<TrafficZone> {
    return this.trafficService.findById(id);
  }

  @Mutation(() => TrafficZone)
  async updateTrafficLevel(@Args('input') input: UpdateTrafficLevelInput): Promise<TrafficZone> {
    return this.trafficService.updateTrafficLevel(input);
  }
}
