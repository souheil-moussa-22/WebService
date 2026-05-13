import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsISO8601 } from 'class-validator';

@InputType()
export class CreateIncidentInput {
  @Field()
  @IsString()
  type: string;

  @Field()
  @IsString()
  location: string;

  @Field()
  @IsString()
  description: string;

  @Field()
  @IsISO8601()
  startTime: string;
}
