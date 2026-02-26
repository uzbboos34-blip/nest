import { ApiProperty } from "@nestjs/swagger";
import { IsMobilePhone, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateProfileDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    fullname: string

    @ApiProperty()
    @IsMobilePhone("uz-UZ")
    phone: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    country:string
}
