import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWatchHistoryDto } from './dto/create-watch_history.dto';
import { UpdateWatchHistoryDto } from './dto/update-watch_history.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { Status } from '@prisma/client';

@Injectable()
export class WatchHistoryService {
  constructor(private prisma: PrismaService) {} 
  async create(payload: CreateWatchHistoryDto, currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: currentUser.id,
      },
    });    
    if (!user) {
      throw new NotFoundException("User not found")
    }
    const movie = await this.prisma.movie.findUnique({
      where: {
        id: payload.movie_id
      }
    })
    if (!movie) {
      throw new NotFoundException("Movie not found")
    }
    const played = (payload.watchedDuration / movie!.durationMinutes) * 100

    const existing = await this.prisma.watchHistory.findFirst({
    where: {
      user_id: currentUser.id,
      movie_id: payload.movie_id
    }
  });

  if (existing) {
    await this.prisma.watchHistory.update({
      where: {
        id: existing.id
      },
      data: {
        watchedDuration: movie!.durationMinutes,
        watchedPercentage: played.toFixed(2)
      }
    });
    return {
      success: true,
      message: "Watch history create"
    }
  }

    await this.prisma.watchHistory.create({
      data: {
        ...payload,
        user_id: currentUser.id,
        watchedPercentage: played.toFixed(2)
      }
    })

    return {
      success: true,
      message: "Watch history create"
    }
  }

  async findAll(currentUser: {id: number}) {
    const watchHistory = await this.prisma.watchHistory.findMany({
      where: {
        user_id: currentUser.id,
        status: Status.active
      }
    })

    if (!watchHistory) {
      throw new NotFoundException("Watch history not found")
    }

    return {
      success: true,
      data: watchHistory
    }
  }

  async findOne(id, currentUser: {id: number}) {
    const watchHistory = await this.prisma.watchHistory.findFirst({
      where: {
        id,
        user_id: currentUser.id,
        status: Status.active
      }
    })

    if (!watchHistory) {
      throw new NotFoundException("Watch history not found")
    }

    return {
      success: true,
      data: watchHistory
    }
  }

}
