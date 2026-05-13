import { InputType, Field, ID } from '@nestjs/graphql';
import { IsString, IsISO8601, IsOptional } from 'class-validator';

@InputType()
export class UpdateIncidentInput {
  @Field(() => ID)
  @IsString()
  id: string;

  @Field()
  @IsString()
  status: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsISO8601()
  endTime?: string;
}
