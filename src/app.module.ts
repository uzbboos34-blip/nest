import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { FilesModule } from './files/files.module';
import { MessagesModule } from './messages/messages.module';

@Module({
  imports: [UsersModule, FilesModule, MessagesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
