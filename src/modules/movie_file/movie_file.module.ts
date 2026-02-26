import { Module } from '@nestjs/common';
import { MovieFileService } from './movie_file.service';
import { MovieFileController } from './movie_file.controller';

@Module({
  controllers: [MovieFileController],
  providers: [MovieFileService],
})
export class MovieFileModule {}
