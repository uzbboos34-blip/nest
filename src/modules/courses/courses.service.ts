import { ConflictException, Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}
  async create(payload: CreateCourseDto) {
    const course = await this.prisma.courses.findFirst({
      where: {
        name: payload.name
      }
    })

    if (course) {
      throw new ConflictException("Course already exists")
    }

    const res = await this.prisma.courses.create({
      data: {
        ...payload
      }
    })

    return {
      success: true,
      message: "Course created successfully"
    }
  }

  async findAll() {
    return await this.prisma.courses.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} course`;
  }

  update(id: number, updateCourseDto: UpdateCourseDto) {
    return `This action updates a #${id} course`;
  }

  remove(id: number) {
    return `This action removes a #${id} course`;
  }
}
