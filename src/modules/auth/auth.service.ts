import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { join } from 'path';
import fs from "fs";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private jwtService: JwtService,
  ) {}
  async userRegister(payload: CreateAuthDto, filename: string) {
    const existUser = await this.prisma.user.findFirst({
      where: {
        OR: [{ username: payload.username }, { email: payload.email }],
      },
    });

    if (existUser) {
      const filePath = join(process.cwd(), "src", 'uploads', filename)
      await fs.unlinkSync(filePath)
      throw new ConflictException('User already exists');
    }

    const passHash = await bcrypt.hash(payload.password, 10);

    await this.prisma.user.create({
      data: {
        ...payload,
        avatarUrl: filename ?? null,
        role: Role.USER,
        password: passHash,
      },
    });
    return {
      success: true,
      message: 'User created successfully',
    };
  }

  async adminRegister(payload: CreateAuthDto, filename: string) {
    const existUser = await this.prisma.user.findFirst({
      where: {
        OR: [{ username: payload.username }, { email: payload.email }],
      },
    });

    if (existUser) {
      const filePath = join(process.cwd(), "src", 'uploads', filename)
      await fs.unlinkSync(filePath)
      throw new ConflictException('User already exists');
    }

    const passHash = await bcrypt.hash(payload.password, 10);

    await this.prisma.user.create({
      data: {
        ...payload,
        avatarUrl: filename ?? null,
        role: Role.ADMIN,
        password: passHash,
      },
    });
    return {
      success: true,
      message: 'User created successfully',
    };
  }


  async login(payload: LoginDto) {
    const user = await this.prisma.user.findFirst({
      where: { email: payload.email },
    });

    if (!user) {
      throw new BadRequestException('Email or password not found');
    }

    if (!(await bcrypt.compare(payload.password, user.password))) {
      throw new BadRequestException('Email or password not found');
    }

    return {
      success: true,
      token: this.jwtService.sign({
        id: user.id,
        email: user.email,
        role: user.role,
      }),
    };
  }
}
