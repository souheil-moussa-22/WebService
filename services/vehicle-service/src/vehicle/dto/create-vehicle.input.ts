import { InputType, Field } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class CreateVehicleInput {
  @Field()
  @IsString()
  plateNumber: string;

  @Field()
  @IsString()
  model: string;
}
