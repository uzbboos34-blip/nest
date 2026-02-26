import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { Status } from '@prisma/client';

@Injectable()
export class ProfilesService {
  constructor(private prisma: PrismaService){}
  async create(payload: CreateProfileDto, currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({where:{id:currentUser.id}})

    if (!user) {
      throw new NotFoundException("User not found")
    }
    const profile = await this.prisma.profile.findUnique({where:{phone:payload.phone} })

    if (profile) {
      throw new ConflictException("Phone already exists")
    }

    await this.prisma.profile.create({
      data:{
        ...payload,
        user_id:currentUser.id
      }
    })

    return {
      success: true,
      message:"Profile created"
    }
  }

  async findAll() {
    return await this.prisma.profile.findMany()
  }

  async findOne(currentUser: {id: number}) {
    return await this.prisma.profile.findFirst({where: {user_id:currentUser.id}})
  }

  async update(payload: UpdateProfileDto, currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({where:{id:currentUser.id}})

    if (!user) {
      throw new NotFoundException("User not found")
    }
    const profile = await this.prisma.profile.findFirst({where:{user_id:currentUser.id}})

    if (!profile) {
      throw new NotFoundException("Profile not found")
    }

    if (payload.phone) {
      const res = await this.prisma.profile.findUnique({where:{phone:payload.phone} })

      if (res) {
        throw new ConflictException("Phone already exists")
      }
    }

    await this.prisma.profile.update({
      where:{id:profile.id},
      data:{
        ...payload,
        user_id:currentUser.id
      }
    })

    return {
      success:true,
      message:"Profile updated"
    }
    
  }

  async remove(currentUser: {id: number}) {
    const profile = await this.prisma.profile.findFirst({where:{user_id:currentUser.id}})
    if (!profile) {
      throw new NotFoundException("Profile not found")
    }

    await this.prisma.profile.update({
      where:{id:profile.id},
      data:{status:Status.inactive}
    })

    return {
      success:true,
      message:"Profile deleted"
    }
  }
}
