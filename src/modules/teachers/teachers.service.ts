import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import * as bcrypt from "bcrypt";
import { join } from "path";
import fs from "fs";
@Injectable()
export class TeachersService {
  constructor(private prisma: PrismaService) {}
  async create(payload: CreateTeacherDto, filename: string) {
    const existTeacher = await this.prisma.teachers.findFirst({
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

    if (existTeacher) {
      const filePath = join(process.cwd(), "src", "uploads", filename)
      await fs.unlinkSync(filePath)
      throw new ConflictException("Teacher already exists")
    }

    const passHash = await bcrypt.hash(payload.password, 10)

    await this.prisma.teachers.create({
      data: {
          ...payload,
          password: passHash,
          photo: filename ?? null
      }
    })

    return {
      success: true,
      message: "Teacher created successfully"
    }
  }


  async findAll() {
    const teachers = await this.prisma.teachers.findMany({
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        photo: true,
        address: true,
        status: true
      }
    });

    return {
      success: true,
      data:teachers
    }
  }

  async findOne(id: number) {
    const teacher = await this.prisma.teachers.findUnique({
      where: {
        id
      },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        photo: true,
        address: true,
        status: true
      }
    })
    if (!teacher) {
      throw new NotFoundException("Teacher not found")
    }
    return{
      success: true,
      data: teacher
    }
  }

  async update(id: number, payload: UpdateTeacherDto, filename?: string) {
    const teacher = await this.prisma.teachers.findUnique({where: {id}})

    if (!teacher) {
      throw new NotFoundException("Teacher not found")
    }
    let photo = teacher.photo

    if(filename) {
      if (teacher.photo) {
        const filePath = join(process.cwd(), "src", "uploads", teacher.photo)
        console.log();
        
        await fs.unlinkSync(filePath)
      }
      photo = filename
    }
    let passHash
    if (payload.password) {
      passHash = await bcrypt.hash(payload.password, 10)
    }
    await this.prisma.teachers.update({
      where: {id},
      data: {
        ...payload,
        photo,
        password:passHash
      }
    })
    return {
      success: true,
      message: "Teacher updated successfully"
    }

  }

  async remove(id: number) {
    const teacher = this.prisma.teachers.findUnique({where: {id}})
    if (!teacher) {
      throw new NotFoundException("Teacher not found")
    }
    await this.prisma.teachers.delete({where: {id}})
    return {
      success: true,
      message: "Teacher deleted successfully"
    }
  }
}
