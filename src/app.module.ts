import { Module } from '@nestjs/common';
import { UserModul } from './modules/usres/user.module';
import { PostsModule } from './modules/posts/posts.module';

@Module({
  imports: [UserModul, PostsModule],
})
export class AppModule {}
