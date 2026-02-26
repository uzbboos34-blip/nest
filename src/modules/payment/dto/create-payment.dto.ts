import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { PaymentMethod, PaymentStatus } from "@prisma/client";
import { IsEnum, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString } from "class-validator";

export class CreatePaymentDto {
    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    amount: number

    @ApiProperty({ enum: PaymentMethod })
    @IsEnum(PaymentMethod)
    paymentMethod: PaymentMethod;

    @ApiProperty({
    example: {
        cardLast4: "4242",
        provider: "Click",
        paidAt: "2026-02-24T10:00:00Z"
    },
    type: Object
    })
    @IsObject()
    paymentDetails: Record<string, any>;

    @ApiPropertyOptional({ example: "TXN_123456789" })
    @IsOptional()
    @IsString()
    externalTransactionId?: string;
}
