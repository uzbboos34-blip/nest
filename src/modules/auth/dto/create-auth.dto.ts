import { IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength} from "class-validator";

export class CreateAuthRegisterDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(20)
    @MinLength(3)
    username: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsNumber()
    @IsNotEmpty()
    age: number;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    @MaxLength(20)
    password: string;
}
