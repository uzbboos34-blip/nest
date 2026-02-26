import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateProfileDto } from './create-profile.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { Status } from '@prisma/client';

export class UpdateProfileDto extends PartialType(CreateProfileDto) {
    @ApiProperty({ enum: Status, required: false })
        @IsOptional()
        @IsEnum(Status)
        status?: Status;

}
