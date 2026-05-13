import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class Incident {
  @Field(() => ID)
  id: string;

  @Field()
  type: string;

  @Field()
  location: string;

  @Field()
  description: string;

  @Field()
  status: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field()
  startTime: Date;

  @Field({ nullable: true })
  endTime?: Date;
}
