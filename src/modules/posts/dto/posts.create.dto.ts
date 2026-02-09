import { IsNumber, IsString } from "class-validator";

export class CreatePostDto {
    @IsNumber()
    id: number;

    @IsNumber()
    userId: number;
    
    @IsString()
    title: string;

    @IsString()
    content: string;
}