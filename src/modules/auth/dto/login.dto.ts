import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNumber, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'uzbboos34@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '1234567' })
  @IsString()
  password: string;
}
