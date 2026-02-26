import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateMovieCategoryDto } from './create-movie_category.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { Status } from '@prisma/client';

export class UpdateMovieCategoryDto extends PartialType(
  CreateMovieCategoryDto,
) {
  @ApiPropertyOptional({ example: Status.active })
  @IsOptional()
  @IsEnum(Status)
  status?: Status
}
