import { IsNumber} from "class-validator";

export class CreateOrdersDto {
    @IsNumber()
    user_id: number
}
