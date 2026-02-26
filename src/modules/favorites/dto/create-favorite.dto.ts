import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateFavoriteDto {
    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    movie_id: number;
}
