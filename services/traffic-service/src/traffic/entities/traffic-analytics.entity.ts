import { ObjectType, Field, Int, Float } from '@nestjs/graphql';

@ObjectType()
export class TrafficAnalytics {
  @Field(() => Int)
  total: number;

  @Field(() => Int)
  highCount: number;

  @Field(() => Int)
  mediumCount: number;

  @Field(() => Int)
  lowCount: number;

  @Field(() => Float)
  avgDensity: number;
}
