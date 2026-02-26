import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { Role, Status, SubscriptionStatus, SubscriptionType } from '@prisma/client';
import { join } from 'path';
import fs from "fs";
import { QueryDto } from './dto/query.dto';

@Injectable()
export class MovieService {
  constructor(private prisma: PrismaService) {}
  async create(payload: CreateMovieDto, filename: string, currentUser: {id: number, role: Role}) {
    const user = await this.prisma.user.findUnique({
      where:{id:currentUser.id}
    })

    if (!user) {
      throw new NotFoundException("User not found")
    }

    const existMovie = await this.prisma.movie.findUnique({
      where: {
        slug: payload.slug
      }
    })
    if (existMovie) {
      const filePath = join(process.cwd(), 'src', 'uploads', filename);
      await fs.unlinkSync(filePath);
      throw new ConflictException('Slug allaqachon mavjud')
    }
    await this.prisma.movie.create({
      data: {
        ...payload,
        created_by: currentUser.id,
        viewCount: 0,
        rating: 0,
        posterUrl: filename ?? null
      }
    })

    return {
      success: true,
      message: "Movie created"
    }

    
  }
  async findAll(query: QueryDto,currentUser: {id: number, role: Role}) {
    if (currentUser.role == "USER") {
      const userPlan = await this.prisma.userSubscription.findFirst({
              where:{user_id:currentUser.id},
              select: {
                status: true,
                startDate:true,
                endDate:true,
                subscriptionPlans: {
                  select: {
                    name: true,
                    durationDays:true
                  }
                }
              }
            })
          const newDate = new Date()
          let plan
          if (
            (userPlan?.subscriptionPlans.name == "Premium" && 
            userPlan?.status == "active" &&
            userPlan.endDate <= newDate)
          ) {
            const temp = await this.prisma.userSubscription.findFirst({
              where:{user_id: currentUser.id},
            })
            await this.prisma.userSubscription.update({
              where:{id:temp?.id},
              data:{
                status:SubscriptionStatus.expired
              }
            })
          }
    
          if(userPlan?.subscriptionPlans.name != "Premium"  && userPlan?.status != "active"){
              plan = SubscriptionType.free
          }

          if(userPlan?.subscriptionPlans.name == "Premium2"  && userPlan?.status == "active"){
              plan
          }
    
          if(userPlan?.subscriptionPlans.name == "Premium" && userPlan?.status == "expired"){
              plan = SubscriptionType.free
          }

      const where : any = {
      status: Status.active,
      subscriptionType:plan
      };
      if (query.title) {
        where.title = {
          contains: query.title,
          mode: "insensitive"
        };
      }
      if (query.slug) {
        where.slug = {
          contains: query.slug,
          mode: "insensitive"
        };
      }
      if (query.description) {
        where.description = {
          contains: query.description,
          mode: "insensitive"
        }
      }
      if (query.releaseYear) {
        where.releaseYear = query.releaseYear
      }

      const res = await this.prisma.movie.findMany({
        where
      })
      if (!res) {
        throw new NotFoundException("Movies not found")
      }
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
    const where : any = {}

    if (query.title) {
        where.title = {
          contains: query.title,
          mode: "insensitive"
        };
      }
      if (query.slug) {
        where.slug = {
          contains: query.slug,
          mode: "insensitive"
        };
      }
      if (query.description) {
        where.description = {
          contains: query.description,
          mode: "insensitive"
        }
      }
      if (query.releaseYear) {
        where.releaseYear = query.releaseYear
      }
    const movies = await this.prisma.movie.findMany({where})
    return {
      success: true,
      data: movies
    }
  }

  async findOne(id, currentUser: {id: number, role: Role}) {
    const user = await this.prisma.user.findUnique({
      where:{id:currentUser.id}
    })
    if (!user) {
      throw new NotFoundException("User not found")
    }

    if (currentUser.role == "USER") {

      const userPlan = await this.prisma.userSubscription.findFirst({
              where:{user_id:currentUser.id},
              select: {
                status: true,
                startDate:true,
                endDate:true,
                subscriptionPlans: {
                  select: {
                    name: true,
                    durationDays:true
                  }
                }
              }
            })
          const newDate = new Date()
          let plan
          if (
            (userPlan?.subscriptionPlans.name == "Premium" && 
            userPlan?.status == "active" &&
            userPlan.endDate <= newDate)
          ) {
            const temp = await this.prisma.userSubscription.findFirst({
              where:{user_id: currentUser.id},
            })
            await this.prisma.userSubscription.update({
              where:{id:temp?.id},
              data:{
                status:SubscriptionStatus.expired
              }
            })
          }
    
          if(userPlan?.subscriptionPlans.name != "Premium" && userPlan?.status != "active"){
              plan = SubscriptionType.free
          }
          
          if(userPlan?.subscriptionPlans.name == "Premium2"  && userPlan?.status == "active"){
              plan
          }
    
          if(userPlan?.subscriptionPlans.name == "Premium" && userPlan?.status == "expired"){
              plan = SubscriptionType.free
          }
      
      const res = await this.prisma.movie.findUnique({
        where: {
          id,
          subscriptionType: plan
        }
      })
      if (!res) {
        throw new NotFoundException("Movie not found")
      }
      return {
        success: true,
        data: res
      }
    }
    const movie = await this.prisma.movie.findUnique({
      where: {
        id
      }
    })
    if (!movie) {
      throw new NotFoundException("Movie not found")
    }
    return {
      success: true,
      data: movie
    }
  }

  async update(id: number, payload: UpdateMovieDto, filename: string,currentUser: {id: number, role: Role}) {
    const movie = await this.prisma.movie.findUnique({
      where: {
        id
      } 
    })
    if (!movie) {
      throw new NotFoundException("Movie not found")
    }

    if (payload.slug) {
      const res = await this.prisma.movie.findUnique({
        where: {
          slug: payload.slug
        } 
      })
      if (res) {
        throw new ConflictException("Slug allaqachon mavjud")
      }
    }

    let photo = movie.posterUrl

    if (filename) {
      if (movie.posterUrl) {
        const filePath = join(process.cwd(), 'src', 'uploads', movie.posterUrl);

        await fs.unlinkSync(filePath);
      }
      photo = filename;
    }
    await this.prisma.movie.update({
      where: {
        id
      },
      data: {
        ...payload,
        created_by: currentUser.id,
        posterUrl: photo
        
      }
    })
    return {
      success: true,
      message: "Movie updated"
    }
  }

  async remove(id, currentUser: {id: number, role: Role}) {
    const user = await this.prisma.user.findUnique({
      where:{id:currentUser.id}
    })

    if (!user) {
      throw new NotFoundException("User not found")
    }

    const movie = await this.prisma.movie.findUnique({
      where: {
        id
      }
    })
    if (!movie) {
      throw new NotFoundException("Movie not found")
    }
    await this.prisma.movie.update({
      where: {
        id
      },
      data: {
        status: Status.inactive,
        created_by: currentUser.id
      }
    })
    return {
      success: true,
      message: "Movie deleted"
    }
  }
}
