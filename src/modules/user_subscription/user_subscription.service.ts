import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserSubscriptionDto } from './dto/create-user_subscription.dto';
import { UpdateUserSubscriptionDto } from './dto/update-user_subscription.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { Role, SubscriptionStatus } from '@prisma/client';

@Injectable()
export class UserSubscriptionService {
  constructor(private prisma: PrismaService) {}
  async create(payload: CreateUserSubscriptionDto, currentUser: {id: number}) {
    const user = await this.prisma.user.findUnique({where:{id:currentUser.id}})

    if (!user) {
      throw new NotFoundException("User not found")
    }
    const plan = await this.prisma.subscriptionPlan.findUnique({where:{id:payload.plan_id}})
    if (!plan) {
      throw new NotFoundException("Plan not found")
    }

    const existUser = await this.prisma.userSubscription.findFirst({
      where:{
        user_id:currentUser.id,
        plan_id:payload.plan_id
      }
    })

    if (existUser) {
      throw new ConflictException("Plan already exists")
    }

    const startDate = new Date();
    const endDate = new Date()
    endDate.setDate(startDate.getDate() + plan.durationDays)

    await this.prisma.userSubscription.create({
      data: {
        ...payload,
        user_id: currentUser.id,
        autoRenew: true,
        startDate,
        endDate
      }
    })

    return {
      success: true,
      message:"User subscription created"
    }
  }


  async findAll(currentUser: {id: number, role: Role}) {
    if (currentUser.role !== "USER") {
      const res = await this.prisma.userSubscription.findMany({
        select:{
        id: true,
        status: true,
        startDate:true,
        endDate:true,
        subscriptionPlans:{
          select:{
            name: true,
            durationDays: true
          }
        },
        users:{
          select:{
            username: true,
            email: true
          }
        }
      }
      })
      return{
        success: true,
        data: res
      }
    }
    const user = await this.prisma.userSubscription.findMany({
      where:{
        user_id:currentUser.id
      },
      select:{
        id: true,
        status: true,
        startDate:true,
        endDate:true,
        subscriptionPlans:{
          select:{
            name: true,
            durationDays: true
          }
        },
        users:{
          select:{
            username: true,
            email: true
          }
        }
      }
      })
    if (!user) {
      throw new NotFoundException("User not found")
    }
    return {
      success: true,
      data: user
    }
  }

  async findOne(id, currentUser: {id: number, role: Role}) {
    if (currentUser.role !== 'USER') {
      const res = await this.prisma.userSubscription.findFirst({
        where: {id},
        select:{
        id: true,
        status: true,
        startDate:true,
        endDate:true,
        subscriptionPlans:{
          select:{
            name: true,
            durationDays: true
          }
        },
        users:{
          select:{
            username: true,
            email: true
          }
        }
      }
      })
    }
    const userSubscription = await this.prisma.userSubscription.findFirst({
      where:{
        id,
        user_id:currentUser.id
      },
      select:{
        id: true,
        status: true,
        startDate:true,
        endDate:true,
        subscriptionPlans:{
          select:{
            name: true,
            durationDays: true
          }
        },
        users:{
          select:{
            username: true,
            email: true
          }
        }
      }
    })
    if (!userSubscription) {
      throw new NotFoundException("User subscription not found")
    }
    return {
      success: true,
      data: userSubscription
    }
  }

  async remove(id: number, currentUser: { id: number }) {

  const subscription = await this.prisma.userSubscription.findFirst({
    where: {
      id,
      user_id: currentUser.id
    }
  });

  if (!subscription) {
    throw new NotFoundException("Subscription not found");
  }

  await this.prisma.userSubscription.update({
    where: { id },
    data: { status: SubscriptionStatus.canceled }
  });

  return {
    success: true,
    message: "Subscription cancelled"
  };
  }
}
