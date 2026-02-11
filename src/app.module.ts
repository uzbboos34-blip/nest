import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { PrismaModule } from './core/database/prisma.model';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/users/users.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    AuthModule, 
    PrismaModule, 
    UsersModule
  ]
})
export class AppModule {}
