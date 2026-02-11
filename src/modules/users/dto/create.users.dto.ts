import { IsString } from "class-validator";

export class CreateUsersDto {
    @IsString()
    full_name: string

    @IsString()
    email: string

    @IsString()
    age: string

    @IsString()
    password: string

    
}
