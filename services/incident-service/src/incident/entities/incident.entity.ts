import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
export class Incident {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field()
  description: string;

  @Field()
  type: string;

  @Field()
  status: string;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;

  @Field()
  createdAt: Date;
}
