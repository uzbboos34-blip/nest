import { ApiProperty } from "@nestjs/swagger";
import { IsDecimal, IsNumber } from "class-validator";

export class CreateWatchHistoryDto {
    @ApiProperty()
    @IsNumber()
    movie_id: number;

    @ApiProperty()
    @IsNumber()
    watchedDuration: number;
}
