import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { Role, Status } from '@prisma/client';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class ReviewService {
  constructor(private readonly prisma: PrismaService) {}
  async create(payload: CreateReviewDto, currentUser: {id: number, role: Role}) {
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

    await this.prisma.review.create({
      data: {
        ...payload,
        user_id: currentUser.id
      }
    })

    return {
      success: true,
      message: "Review created"
    }
  }

  async findAll(currentUser: {id: number, role: Role}) {
    if (currentUser.role == 'USER') {
      const res = await this.prisma.review.findMany({
        where: {
          user_id: currentUser.id,
          status: Status.active 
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
          users: {
            select: {
              username: true,
              email: true,
              avatarUrl: true
            }
          }
        }
      })
      return {
        success: true,
        data: res
      }
    }
    const user = await this.prisma.review.findMany({
      where: {
        status: Status.active 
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
        users: {
          select: {
            role: true
          }
        }
      }
    })
    return {
      success: true,
      data: user
    }
  }

  async findOne(id, currentUser: {id: number, role: Role}) {
    if (currentUser.role == 'USER') {
      const res = await this.prisma.review.findUnique({
        where: {
          id, user_id: currentUser.id, status: Status.active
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
            }
          },
          users: {
            select: {
              username: true,
              email: true,
              avatarUrl: true
            }
          }
        }
      })
      return {
        success: true,
        data: res
      }
    }
    const user = await this.prisma.review.findUnique({
      where: {
        id, status: Status.active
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
          }
        },
        users: {
          select: {
            role: true
          }
        }
      }
    })
    return {
      success: true,
      data: user
    }
  }

  async update(id, payload: UpdateReviewDto,currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: currentUser.id
      }
    })
    if (!user) {
      throw new NotFoundException("User not found")
    }
    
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
    await this.prisma.review.update({
      where: {
        id
      },
      data: {
        ...payload,
        user_id: currentUser.id
      }
    })
    return {
      success: true,
      message: "Review updated"
    }
  }

  async remove(id, currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: currentUser.id
      }
    })
    if (!user) {
      throw new NotFoundException("User not found")
    }
    await this.prisma.review.update({
      where: {
        id, user_id: currentUser.id, status: Status.active
      },
      data: {
        status: Status.inactive
      }
    })
    return {
      success: true,
      message: "Review deleted"
    }
  }
}
