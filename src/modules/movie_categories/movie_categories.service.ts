import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMovieCategoryDto } from './dto/create-movie_category.dto';
import { UpdateMovieCategoryDto } from './dto/update-movie_category.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { Role, Status } from '@prisma/client';

@Injectable()
export class MovieCategoriesService {
  constructor(private prisma: PrismaService) {} 
  async create(payload: CreateMovieCategoryDto) {
    const movie = await this.prisma.movie.findUnique({
      where: {
        id: payload.movie_id
      }
    })
    if (!movie) {
      throw new NotFoundException("Movie not found")
    }
    const category = await this.prisma.categories.findUnique({
      where: {
        id: payload.category_id
      }
    })
    if (!category) {
      throw new NotFoundException("Category not found")
    }

    return this.prisma.movieCategories.create({
      data: {
        ...payload
      }
    })
  }

  async findAll(currentUser: {id: number, role: Role}) {
    if (currentUser.role == "USER") {
      const res = await this.prisma.movieCategories.findMany({
        where: {
          movies: {
            status: Status.active,
          },
          categories: {
            status: Status.active
          }
        },
        select:{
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
            }
          },
          categories: {
            select: {
              name: true,
              slug: true,
              description: true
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
    const movieCategories = await this.prisma.movieCategories.findMany({
      select:{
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
            }
          },
          categories: {
            select: {
              name: true,
              slug: true,
              description: true
            }
          }
        }
      })
    return {
      success: true,
      data: movieCategories
    }
  }

  async findOne(id, currentUser: {id: number, role: Role}) {
    if (currentUser.role == "USER") {
      const res = await this.prisma.movieCategories.findUnique({
        where: {
          id,
          movies: {
            status: Status.active
          },
          categories: {
            status: Status.active
          }
        },
        select:{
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
            }
          },
          categories: {
            select: {
              name: true,
              slug: true,
              description: true
            }
          }
        }
      })
      if (!res) {
        throw new NotFoundException("MovieCategory not found")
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
    const movieCategory = await this.prisma.movieCategories.findUnique({
      where: {
        id
      },
      select:{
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
            }
          },
          categories: {
            select: {
              name: true,
              slug: true,
              description: true
            }
          }
        }
    })
    if (!movieCategory) {
      throw new NotFoundException("MovieCategory not found")
    } else {
      return {
        success: true,
        data: movieCategory
      }
    }
  }

  async update(id: number, payload: UpdateMovieCategoryDto) {
    if (payload.movie_id) {
      const movie = await this.prisma.movie.findUnique({
        where: {
          id: payload.movie_id
        }
      })
      if (!movie) {
        throw new NotFoundException("Movie not found")
      }
    }
    if (payload.category_id) {
      const category = await this.prisma.categories.findUnique({
        where: {
          id: payload.category_id
        }
      })
      if (!category) {
        throw new NotFoundException("Category not found")
      }
    }
    await this.prisma.movieCategories.update({
      where: {
        id
      },
      data: payload
    })
    return {
      success: true,
      message: "MovieCategory updated"
    }
  }

  async remove(id) {
    const res = await this.prisma.movieCategories.findUnique({
      where: {
        id
      }
    })
    if (!res) {
      throw new NotFoundException("MovieCategory not found")
    }

    await this.prisma.movieCategories.update({
      where: {
        id
      },
      data: {
        status: Status.inactive
      }
    })
    const movie = await this.prisma.movie.update({
      where: {
        id: res.movie_id
      },
      data: {
        status: Status.inactive
      }
    })
    if (!movie) {
      throw new NotFoundException("Movie not found")
    }
    return {
      success: true,
      message: "MovieCategory deleted"
    }
  }
}
