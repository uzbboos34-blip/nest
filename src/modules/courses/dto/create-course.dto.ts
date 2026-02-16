import { Type } from 'class-transformer';
import { IsNumber, IsNotEmpty, IsString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CourseLevel } from '@prisma/client';

export class CreateCourseDto {

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    name: string;
    
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    description: string;
    
    @ApiProperty({ example: 1200000 })
    @Type(() => Number)
    @IsNumber()
    @IsNotEmpty()
    price: number;
    
    @ApiProperty({ example: 6 })
    @Type(() => Number)
    @IsNumber()
    @IsNotEmpty()
    duration_month: number;
    
    @ApiProperty({ example: 48 })
    @Type(() => Number)
    @IsNumber()
    @IsNotEmpty()
    duration_hours: number;
    
    @ApiProperty({ enum: CourseLevel, example: CourseLevel.beginner })
    @IsEnum(CourseLevel)
    level: CourseLevel;

}
