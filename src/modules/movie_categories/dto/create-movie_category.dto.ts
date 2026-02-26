import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateMovieCategoryDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    movie_id: number

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    category_id: number
}
