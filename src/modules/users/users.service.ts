import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { join } from 'path';
import fs from "fs";
import * as bcrypt from "bcrypt";
import { Status } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  async findAll() {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        avatarUrl: true,
      },
    });

    return {
      success: true,
      data: users,
    };
  }

  async findOne(id) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        avatarUrl: true,
      }
    });

    return {
      success: true,
      data: user,
    };
  }

  async update(id: number, payload: UpdateUserDto, filename?: string) {
    const user = await this.prisma.user.findUnique({where: {id}})
    
    if (!user) {
      throw new NotFoundException("User not found")
    }
    let photo = user.avatarUrl

    if (filename) {
      if (user.avatarUrl) {
        const filePath = join(process.cwd(), "src", "uploads", user.avatarUrl)
        await fs.unlinkSync(filePath)
      }
      photo = filename
    }

    let passHash
    if (payload.password) {
      passHash = await bcrypt.hash(payload.password, 10)
    }

    await this.prisma.user.update({
      where: {id},
      data: {
        ...payload,
        avatarUrl: photo,
        password: passHash
      }
    })

    return {
      success: true,
      message:"User update successfully"
    }
  }

  async remove(id: number) {
    const user  = await this.prisma.user.findUnique({where: {id}})

    if (!user) {
      throw new NotFoundException("User not found")
    }

    await this.prisma.user.update({
      where: {id},
      data: {
        status: Status.inactive
      }
    })
    return {
      success: true,
      message:"User deleted"
    }
  }
}
