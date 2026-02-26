import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.model';
import { UsersModule } from './modules/users/users.module';
import { ProfilesModule } from './modules/profiles/profiles.module';
import { SubscriptionPlanModule } from './modules/subscription_plan/subscription_plan.module';
import { UserSubscriptionModule } from './modules/user_subscription/user_subscription.module';
import { PaymentModule } from './modules/payment/payment.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { MovieModule } from './modules/movie/movie.module';
import { MovieCategoriesModule } from './modules/movie_categories/movie_categories.module';
import { MovieFileModule } from './modules/movie_file/movie_file.module';
import { FavoritesModule } from './modules/favorites/favorites.module';
import { ReviewModule } from './modules/review/review.module';
import { WatchHistoryModule } from './modules/watch_history/watch_history.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    PrismaModule,
    UsersModule,
    ProfilesModule,
    SubscriptionPlanModule,
    UserSubscriptionModule,
    PaymentModule,
    CategoriesModule,
    MovieModule,
    MovieCategoriesModule,
    MovieFileModule,
    FavoritesModule,
    ReviewModule,
    WatchHistoryModule,
  ],
})
export class AppModule {}
