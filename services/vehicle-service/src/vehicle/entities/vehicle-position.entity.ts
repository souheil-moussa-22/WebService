import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
export class VehiclePosition {
  @Field(() => ID)
  id: string;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;

  @Field(() => Float)
  speed: number;

  @Field()
  timestamp: Date;

  @Field()
  vehicleId: string;
}
