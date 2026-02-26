import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateMovieFileDto {
    @ApiProperty()
    @Type(() => Number)
    @IsNotEmpty()
    movie_id: number
    
    @ApiProperty()
    @IsNotEmpty()
    @IsString() 
    quality: string

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    language: string
}
