import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import * as bcrypt from "bcrypt";
import { PrismaService } from 'src/core/database/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService, 
    private readonly jwtService: JwtService
  ) {}
  async login(payload: CreateAuthDto) {    
    const user = await this.prisma.user.findFirst({
      where: {
        phone: payload.phone
      }
    })
    if (!user) {
      throw new  BadRequestException("User or password not found")
    }

    const res = await bcrypt.compare(payload.password, user.password);
    if (!res) {
      throw new  BadRequestException("User or password not found")
    }

    return {
      success: true,
      token: this.jwtService.sign({
        id: user.id,
        email: user.email,
        role: user.role
      })
    }
  }
}
