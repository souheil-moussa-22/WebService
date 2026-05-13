import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { NotificationService } from './notification.service';
import { Notification } from './entities/notification.entity';

@Resolver(() => Notification)
export class NotificationResolver {
  constructor(private notificationService: NotificationService) {}

  @Query(() => [Notification])
  async userNotifications(@Args('userId', { type: () => ID }) userId: string): Promise<Notification[]> {
    return this.notificationService.getNotificationsByUser(userId);
  }

  @Mutation(() => Notification)
  async markNotificationAsRead(@Args('id', { type: () => ID }) id: string): Promise<Notification> {
    return this.notificationService.markAsRead(id);
  }

  @Mutation(() => Notification)
  async deleteNotification(@Args('id', { type: () => ID }) id: string): Promise<Notification> {
    return this.notificationService.deleteNotification(id);
  }
}
