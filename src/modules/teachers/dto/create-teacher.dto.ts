import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsMobilePhone, IsNotEmpty, IsString, IsStrongPassword } from "class-validator";

export class CreateTeacherDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    first_name: string;
    
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    last_name: string;
    
    @ApiProperty()
    @IsEmail()
    email: string;
    
    @ApiProperty()
    @IsStrongPassword()
    password: string;

    @ApiProperty()
    @IsMobilePhone('uz-UZ')
    phone: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    address: string
}
