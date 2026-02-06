import { Module } from '@nestjs/common';
import { UserModul } from './modules/usres/user.module';

@Module({
  imports: [UserModul],
})
export class AppModule {}
