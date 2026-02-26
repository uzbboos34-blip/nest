import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFavoriteDto } from './dto/create-favorite.dto';
import { UpdateFavoriteDto } from './dto/update-favorite.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { Status } from '@prisma/client';

@Injectable()
export class FavoritesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(payload: CreateFavoriteDto, currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({where:{id:currentUser.id}})

    if (!user) {
      throw new NotFoundException("User not found")
    }

    const movie = await this.prisma.movie.findUnique({where:{id:payload.movie_id}})

    if (!movie) {
      throw new NotFoundException("Movie not found")
    }
    await this.prisma.favorites.create({
      data: {
        ...payload,
        user_id: currentUser.id
      }
    })
    return {
      success: true,
      message: "Favorite created"
    }
  }

  async findAll(currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({where:{id:currentUser.id}})

    if (!user) {
      throw new NotFoundException("User not found")
    }
    const favorites = await this.prisma.favorites.findMany({
      where:{
        user_id:currentUser.id,
        status: Status.active
      },
      select: {
        id: true,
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
          },
        },
        users: {
          select: {
            username: true,
            email: true
          }
        }
      }
      })
    return {
      success: true,
      data: favorites
    }
  }

  async findOne(id, currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({where:{id:currentUser.id}})

    if (!user) {
      throw new NotFoundException("User not found")
    }
    const favorite = await this.prisma.favorites.findFirst({
      where: {
        id,
        user_id: currentUser.id,
        status: Status.active
      },
      select: {
        id: true,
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
          },
        },
        users: {
          select: {
            username: true,
            email: true
          }
        }
      }
    })
    if (!favorite) {
      throw new NotFoundException("Favorite not found")
    }
    return {
      success: true,
      data: favorite
    }
  }

  async remove(id, currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({where:{id:currentUser.id}})

    if (!user) {
      throw new NotFoundException("User not found")
    }

    const favorite = await this.prisma.favorites.findUnique({
      where: {id}
    })
    if (!favorite) {
      throw new NotFoundException("Favorite not found")
    }
    await this.prisma.favorites.update({
      where: {id},
      data: {
        status: Status.inactive
      }
    })
    return {
      success: true,
      message:"Favorite deleted"
    }
  }
}
