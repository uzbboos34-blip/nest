import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateMovieFileDto } from './create-movie_file.dto';
import { Status } from '@prisma/client';
import { IsEnum, IsOptional } from 'class-validator';

export class UpdateMovieFileDto extends PartialType(CreateMovieFileDto) {
    @ApiPropertyOptional({ enum: Status })
    @IsOptional()
    @IsEnum(Status)
    status?: Status
}
