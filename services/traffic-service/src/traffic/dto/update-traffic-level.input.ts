import { InputType, Field, ID, Float } from '@nestjs/graphql';
import { IsString, Min, Max } from 'class-validator';

@InputType()
export class UpdateTrafficLevelInput {
  @Field(() => ID)
  @IsString()
  zoneId: string;

  @Field(() => Float)
  @Min(0)
  @Max(1)
  density: number;
}
