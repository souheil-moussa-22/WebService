import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
export class TrafficZone {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  coordinates: string;

  @Field(() => Float)
  density: number;

  @Field()
  level: string;

  @Field()
  updatedAt: Date;
}
