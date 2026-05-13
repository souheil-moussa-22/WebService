import { Resolver, Query, Mutation, Args, ID, Subscription } from '@nestjs/graphql';
import { NotificationService } from './notification.service';
import { Notification } from './entities/notification.entity';
import { PubSub } from 'graphql-subscriptions';

const pubSub = new PubSub();

@Resolver(() => Notification)
export class NotificationResolver {
  constructor(private notificationService: NotificationService) {}

  @Query(() => [Notification])
  async notifications(@Args('userId') userId: string): Promise<Notification[]> {
    return this.notificationService.findByUser(userId);
  }

  @Mutation(() => Notification)
  async markAsRead(@Args('id', { type: () => ID }) id: string): Promise<Notification> {
    return this.notificationService.markAsRead(id);
  }

  @Mutation(() => Notification)
  async sendNotification(
    @Args('userId') userId: string,
    @Args('title') title: string,
    @Args('message') message: string,
  ): Promise<Notification> {
    const notification = await this.notificationService.create(userId, title, message);
    pubSub.publish('notificationReceived', { notificationReceived: notification });
    return notification;
  }

  @Subscription(() => Notification)
  notificationReceived() {
    return pubSub.asyncIterator('notificationReceived');
  }
}
