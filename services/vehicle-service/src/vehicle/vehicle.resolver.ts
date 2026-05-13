import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { VehicleService } from './vehicle.service';
import { Vehicle } from './entities/vehicle.entity';
import { VehiclePosition } from './entities/vehicle-position.entity';
import { CreateVehicleInput } from './dto/create-vehicle.input';
import { AddPositionInput } from './dto/add-position.input';

@Resolver(() => Vehicle)
export class VehicleResolver {
  constructor(private vehicleService: VehicleService) {}

  @Mutation(() => Vehicle)
  async createVehicle(@Args('input') input: CreateVehicleInput): Promise<Vehicle> {
    return this.vehicleService.createVehicle(input);
  }

  @Query(() => [Vehicle])
  async vehicles(): Promise<Vehicle[]> {
    return this.vehicleService.findAll();
  }

  @Query(() => Vehicle)
  async vehicleById(@Args('id', { type: () => ID }) id: string): Promise<Vehicle> {
    return this.vehicleService.findById(id);
  }

  @Mutation(() => VehiclePosition)
  async addVehiclePosition(@Args('input') input: AddPositionInput): Promise<VehiclePosition> {
    return this.vehicleService.addPosition(input);
  }

  @Query(() => [VehiclePosition])
  async vehicleHistory(@Args('vehicleId', { type: () => ID }) vehicleId: string): Promise<VehiclePosition[]> {
    return this.vehicleService.getVehicleHistory(vehicleId);
  }
}
