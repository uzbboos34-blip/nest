import { IsOptional, IsString } from "class-validator";

export class UpdateUsersDto {
    @IsOptional()
    @IsString()
    full_name?: string;

    @IsOptional()
    @IsString()
    email?: string;

    @IsOptional()
    @IsString()
    age?: number;

    @IsOptional()
    @IsString()
    password?: string;
}
