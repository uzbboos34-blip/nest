import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { UserRole } from '@prisma/client';
import * as bcrypt from "bcrypt";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  async create(payload: CreateUserDto) {

      const admin = await this.prisma.user.findFirst({
          where: {
              OR: [
                  {
                      email: payload.email
                  },
                  {
                      phone: payload.phone
                  }
              ]
          }
      })
      
      if (admin) {
          throw new ConflictException("User already exists")
      }
      
      const hashPass = await bcrypt.hash(payload.password, 10)


      await this.prisma.user.create({
          data:{ 
            ...payload,
            role: UserRole.ADMIN,
            password: hashPass
          }
      })

      return {
          success: true,
          message: "User created successfully"
      }
  }

  async findAll() {
    return await this.prisma.user.findMany();
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: {
        id
      },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        address: true
      }
    })
    if (!user) {
      throw new NotFoundException("User not found")
    }
    return{
      success: true,
      data: user
    }

  }

  async update(id: number, payload: UpdateUserDto) {
    const data: any = {
      first_name: payload.first_name,
      last_name: payload.last_name,
      email: payload.email,
      phone: payload.phone,
      address: payload.address,
      role:UserRole.ADMIN
    }
    if (payload.password) {
      data.password = await bcrypt.hash(payload.password, 10);
    }
    await this.prisma.user.update({
      where: {id},
          data
        })
    return {
      success: true,
      message: "User updated successfully"
    }
  }

  delete(id: number) {
    const user = this.prisma.user.delete({
      where: {id}
    })
    if (!user) {
      throw new NotFoundException("User not found")
    }
    return{
      success: true,
      message: "User deleted successfully"
    }
  }
}
