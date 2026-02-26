import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { SubscriptionType } from "@prisma/client";
import { Type } from "class-transformer";
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl } from "class-validator";

export class CreateMovieDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    title: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    slug: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    description?: string;
    
    @ApiProperty()
    @Type(() => Number)
    @IsNotEmpty()
    @IsNumber()
    releaseYear: number;

    @ApiProperty()
    @Type(() => Number)
    @IsNotEmpty()
    @IsNumber()
    durationMinutes: number;

    @ApiProperty({ enum: SubscriptionType, example: SubscriptionType.free })
    @IsEnum(SubscriptionType)
    subscriptionType: SubscriptionType;
}
