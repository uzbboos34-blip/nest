import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsObject, IsString } from "class-validator";

export class CreateSubscriptionPlanDto {
    @ApiProperty()
    @IsString()
    name: string

    @ApiProperty()
    @IsNumber()
    price: number

    @ApiProperty()
    @IsNumber()
    durationDays: number

    @ApiProperty({
    example: {
        maxProjects: 10,
        support: true,
        analytics: true
    }
    })
    @IsObject()
    features: Record<string, any>
}
