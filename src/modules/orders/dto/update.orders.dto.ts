import { IsNumber, IsOptional } from "class-validator";

export class UpdateOrdersDto {
    @IsOptional()
    @IsNumber()
    user_id?: number
}
