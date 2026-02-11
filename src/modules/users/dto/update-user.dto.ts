import { IsEmail, IsNumber, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class UpdateUserDto{
    @IsOptional()
    @MaxLength(20)
    @MinLength(3)
    username?: string;
    
    @IsOptional()
    @IsEmail()
    email?: string;
    
    @IsOptional()
    @IsNumber()
    age?: number;
    
    @IsOptional()
    @IsString()
    @MinLength(6)
    @MaxLength(20)
    password?: string;
}