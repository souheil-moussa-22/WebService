import { InputType, Field, Float } from '@nestjs/graphql';
import { IsString } from 'class-validator';

@InputType()
export class CreateIncidentInput {
  @Field()
  @IsString()
  title: string;

  @Field()
  @IsString()
  description: string;

  @Field()
  @IsString()
  type: string;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;
}
