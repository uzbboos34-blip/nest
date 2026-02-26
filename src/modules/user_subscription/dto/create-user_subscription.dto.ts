import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateUserSubscriptionDto {
    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    plan_id: number
}
