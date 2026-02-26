import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, Min, MinLength } from "class-validator";

export class CreateReviewDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    movie_id: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    @MaxLength(10)
    @MinLength(0)
    rating: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    comment?: string;
}
