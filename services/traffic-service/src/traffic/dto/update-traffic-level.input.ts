import { InputType, Field, ID, Float } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class UpdateTrafficLevelInput {
  @Field(() => ID)
  @IsString()
  zoneId: string;

  @Field(() => Float)
  density: number;

  @Field()
  @IsString()
  level: string;
}
