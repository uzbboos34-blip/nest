import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateFavoriteDto } from './create-favorite.dto';
import { Status } from '@prisma/client';
import { IsEnum, IsOptional } from 'class-validator';

export class UpdateFavoriteDto extends PartialType(CreateFavoriteDto) {
    @ApiPropertyOptional({ enum: Status })
    @IsOptional()
    @IsEnum(Status)
    status?: Status
}
