import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateMovieDto } from './create-movie.dto';
import { IsNumber, IsOptional, Max, Min } from 'class-validator';
import { Status } from '@prisma/client';
import { Type } from 'class-transformer';

export class UpdateMovieDto extends PartialType(CreateMovieDto) {
    @ApiPropertyOptional()
    @IsOptional()
    status?: Status
}
