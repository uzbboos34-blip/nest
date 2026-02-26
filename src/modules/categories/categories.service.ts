import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { Role, Status } from '@prisma/client';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}
  async create(payload: CreateCategoryDto) {
    const category = await this.prisma.categories.findUnique({
      where:{
        slug: payload.slug
      }
    })

    if (category) {
      throw new ConflictException('Bu slug allaqachon mavjud')
    }
    await this.prisma.categories.create({
      data: payload
    })

    return {
      success: true,
      message:"Category created"
    }
  }


  async findAll(currentUser: {id: number, role: Role}) {
    if (currentUser.role != "USER") {
      const res = await this.prisma.categories.findMany()

      return {
        success: true,
        data: res
      }
    }
    const user = await this.prisma.user.findUnique({
      where:{id:currentUser.id}
    })
    if (!user) {
      throw new NotFoundException("User not found")
    }
    const categories = await this.prisma.categories.findMany({
      where:{
        status: Status.active
      },
    })
    return {
      success: true,
      data: categories
    }
  }

  async findOne(id, currentUser: {id: number, role: Role}) {
    if (currentUser.role != "USER") {
      const res = await this.prisma.categories.findUnique({
        where: {id}
      })
      return {
        success: true,
        data: res
      }
    }
    const user = await this.prisma.user.findUnique({
      where:{id:currentUser.id}
    })
    if (!user) {
      throw new NotFoundException("User not found")
    }
    const category = await this.prisma.categories.findUnique({
      where: {id, status: Status.active}
    })
    if (!category) {
      throw new NotFoundException("Category not found")
    }
    return {
      success: true,
      data: category
    }
  }

  async update(id: number, payload: UpdateCategoryDto) {
    const category = await this.prisma.categories.findUnique({
      where: {id}
    })
    if (!category) {
      throw new NotFoundException("Category not found")
    }

  if (payload.slug) {
    const res = await this.prisma.categories.findUnique({
      where: {slug: payload.slug}
    })
    if (res) {
      throw new ConflictException("Slug allaqachon mavjud")
    }
  }

    await this.prisma.categories.update({
      where: {id},
      data: payload
    })

    return {
      success: true,
      message:"Category updated"
    }
  }

  async remove(id: number) {
    const category = await this.prisma.categories.findUnique({
      where: {id, status: Status.active}
    })
    if (!category) {
      throw new NotFoundException("Category not found")
    }
    await this.prisma.categories.update({
      where: {id},
      data: {status: Status.inactive}
    })
    return {
      success: true,
      message:"Category deleted"
    }
  }
}
