import { InputType, Field } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class CreateTrafficZoneInput {
  @Field()
  @IsString()
  name: string;

  @Field()
  @IsString()
  coordinates: string;
}
