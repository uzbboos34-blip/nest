import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisama: PrismaService,
    private jwtService: JwtService
  ) {}

  async register(body) {
    try {
      const hashpass = await bcrypt.hash(body.password, 10)
      const newUser = await this.prisama.user.create({
        data: {
          username: body.username,
          email: body.email,
          age: body.age,
          password: hashpass
        }
      })
      

      return {
        success: true,
        token: this.jwtService.sign({
          id: newUser.id,
          email: newUser.email
        })

      }
    } catch (error) {
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === 'P2002'
        ) {
          throw new BadRequestException('Bu username allaqachon band');
        }

      throw error;
      }
  } 
  async login(body) {

    const user = await this.prisama.user.findFirst({
      where: {
        username: body.username
      }
    })
    if (!user) {
      throw new  BadRequestException("User or password not found")
    }

    const res = await bcrypt.compare(body.password, user.password);
    if (!res) {
      throw new  BadRequestException("User or password not found")
    }

    return {
      success: true,
      token: this.jwtService.sign({
        id: user.id,
        email: user.email
      })
    }
  }  
}
