import { InputType, Field, ID, Float } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class AddPositionInput {
  @Field(() => ID)
  @IsString()
  vehicleId: string;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;

  @Field(() => Float)
  speed: number;
}
