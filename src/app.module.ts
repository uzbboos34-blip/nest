import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { PrismaModule } from './core/database/prisma.model';
import { UsersModule } from './modules/users/users.module';
import { OrdersModule } from './modules/orders/orders.module';
import { LoggerMiddleware } from './middleware/logger.middleware';
@Module({
  imports: [PrismaModule, UsersModule, OrdersModule]
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
      consumer.apply(LoggerMiddleware).forRoutes("*")
  }
}
