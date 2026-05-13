import { ObjectType, Field, ID } from '@nestjs/graphql';
import { VehiclePosition } from './vehicle-position.entity';

@ObjectType()
export class Vehicle {
  @Field(() => ID)
  id: string;

  @Field()
  plateNumber: string;

  @Field()
  model: string;

  @Field()
  status: string;

  @Field()
  createdAt: Date;

  @Field(() => [VehiclePosition], { nullable: true })
  positions?: VehiclePosition[];
}
