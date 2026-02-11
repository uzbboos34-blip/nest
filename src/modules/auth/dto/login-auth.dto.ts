import { IsNotEmpty, IsString, Max, MaxLength, MinLength } from "class-validator";

export class LoginAuthDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(20)
    username: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    @MaxLength(20)
    password: string;
}