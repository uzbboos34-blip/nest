import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMovieFileDto } from './dto/create-movie_file.dto';
import { UpdateMovieFileDto } from './dto/update-movie_file.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { Role, Status, SubscriptionStatus, SubscriptionType } from '@prisma/client';
import fs from "fs";
import { join } from 'path';

@Injectable()
export class MovieFileService {
  constructor(private readonly prisma: PrismaService) {}  
  async create(payload: CreateMovieFileDto,  filename: string) {
    const movie = await this.prisma.movie.findUnique({
      where: {
        id: payload.movie_id
      }
    })
    if (!movie) {
      const filePath = join(process.cwd(), 'src', 'uploads', filename);
      await fs.unlinkSync(filePath);
      throw new NotFoundException("Movie not found")
    }

    if (!filename) {
      throw new NotFoundException("File not found")
    }

    try {
      await this.prisma.movieFile.create({
      data: {
        ...payload,
        fileUrl: filename
      }
    })
    } catch (error) {
      if (filename) {
        const filePath = join(process.cwd(), 'src', 'uploads', filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    }
    return {
      success: true,
      message: "File created successfully"
    }
  }

  async findAll(currentUser: {id: number, role: Role}) {
    if (currentUser.role == "USER") {
      const userPlan = await this.prisma.userSubscription.findFirst({
        where:{user_id:currentUser.id},
        select: {
          id: true,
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
      
      
      const res = await this.prisma.movieFile.findMany({
        where: {
        status: Status.active,
        movies:{
            subscriptionType:plan
        }
      },
        select: {
          id: true,
          fileUrl: true,
          quality: true,
          language: true,
          movies: {
            select: {
              title: true,
              slug: true,
              description: true,
              releaseYear: true,
              rating: true,
              posterUrl: true,
              subscriptionType: true,
              viewCount: true,
              durationMinutes: true
            }
          }
        }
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
    const movieFiles = await this.prisma.movieFile.findMany({
      select: {
        id: true,
        fileUrl: true,
        quality: true,
        language: true,
        movies: {
          select: {
            title: true,
            slug: true,
            description: true,
            releaseYear: true,
            rating: true,
            posterUrl: true,
            subscriptionType: true,
            viewCount: true,
            durationMinutes: true
          }
        }
      }
    })
    return {
      success: true,
      data: movieFiles
    }
  }

  async findOne(id, currentUser: {id: number, role: Role}) {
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


      const res = await this.prisma.movieFile.findUnique({
        where: {
          id,
          status: Status.active,
          movies:{
            subscriptionType:plan
        }
        },
        select: {
          id: true,
          fileUrl: true,
          quality: true,
          language: true,
          movies: {
            select: {
              id: true,
              title: true,
              slug: true,
              description: true,
              releaseYear: true,
              rating: true,
              posterUrl: true,
              subscriptionType: true,
              viewCount: true,
              durationMinutes: true
            }
          }
        }
      })
      if (!res) {
        throw new NotFoundException("MovieFile not found")
      }

      const watch = await this.prisma.watchHistory.findFirst({
      where: {
        user_id: currentUser.id,
        movie_id: id
      }
    })

    if (!watch) {
      await this.prisma.movie.update({
        where: {
          id: res.movies.id
        },
        data: {
          viewCount: res.movies.viewCount + 1
        }
      })
    }
    await this.prisma.watchHistory.update({
      where: {
        id: watch?.id
      },
      data: {
        lastWatched: new Date()
      }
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
    const movieFile = await this.prisma.movieFile.findUnique({
      where: {
        id
      },
      select: {
        id: true,
        fileUrl: true,
        quality: true,
        language: true,
        movies: {
          select: {
            title: true,
            slug: true,
            description: true,
            releaseYear: true,
            rating: true,
            posterUrl: true,
            subscriptionType: true,
            viewCount: true,
            durationMinutes: true
          }
        }
      }
    })
    if (!movieFile) {
      throw new NotFoundException("MovieFile not found")
    }
    return {
      success: true,
      data: movieFile
    }
  }

  async update(id, payload: UpdateMovieFileDto, filename: string) {
    const res = await this.prisma.movieFile.findUnique({
      where: {
        id
      }
    })
    if (!res) {
      throw new NotFoundException("MovieFile not found")
    }

    const movie = await this.prisma.movie.findUnique({
      where: {
        id: res.movie_id
      }
    })
    if (!movie) {
      throw new NotFoundException("Movie not found")
    }
    let video = res.fileUrl
    if (filename) {
      if (res.fileUrl) {
        const filePath = join(process.cwd(), 'src', 'uploads', res.fileUrl);
        await fs.unlinkSync(filePath);
      }
      video = filename
    }

    const movieFile = await this.prisma.movieFile.update({
      where: {
        id
      },
      data: {
        ...payload,
        fileUrl: video
      }
    })

    return {
      success: true,
      message: "MovieFile updated successfully"
    }
  }

  async remove(id) {
    const res = await this.prisma.movieFile.findUnique({
      where: {
        id
      }
    })
    if (!res) {
      throw new NotFoundException("MovieFile not found")
    }
    await this.prisma.movieFile.update({
      where: {
        id
      },
      data: {
        status: Status.inactive
      }
    })
    return {
      success: true,
      message:"MovieFile deleted"
    }
  }
}
