import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSubscriptionPlanDto } from './dto/create-subscription_plan.dto';
import { UpdateSubscriptionPlanDto } from './dto/update-subscription_plan.dto';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class SubscriptionPlanService {
  constructor(private prisma: PrismaService) {} 
  async create(payload: CreateSubscriptionPlanDto) {
    const subscription_plan = await this.prisma.subscriptionPlan.findUnique({
      where:{
        name:payload.name
      }
    })
    if (subscription_plan) {
      throw new ConflictException("Subscription plan already exists")
    }
    await this.prisma.subscriptionPlan.create({data:payload})
    return {
      success: true,
      message:"Subscription plan created"
    }
  }

  async findAll() {
    return await this.prisma.subscriptionPlan.findMany()
  }

  findOne(id: number) {
    const subscription_plan = this.prisma.subscriptionPlan.findUnique({where:{id}})
    if (!subscription_plan) {
      throw new NotFoundException("Subscription plan not found")
    }
    return {
      success: true,
      data: subscription_plan
    }
  }

  async update(id: number, payload: UpdateSubscriptionPlanDto) {
    const subscription_plan = await this.prisma.subscriptionPlan.findUnique({
      where:{id}})
    if (!subscription_plan) {
      throw new NotFoundException("Subscription plan not found")
    }

    if (payload.name) {
      const subscription = await this.prisma.subscriptionPlan.findUnique({
      where:{
        name:payload.name
      }
    })
    if (subscription) {
        throw new ConflictException("Subscription plan already exists")
      } 
  }


    await this.prisma.subscriptionPlan.update({
      where:{id},
      data:payload
    })
    return {
      success: true,
      message:"Subscription plan updated"
    }
  }

  async remove(id: number) {
    const subscription_plan = await this.prisma.subscriptionPlan.findUnique({where:{id}})
    if (!subscription_plan) {
      throw new NotFoundException("Subscription plan not found")
    }
    await this.prisma.subscriptionPlan.update({
      where:{id},
      data:{
        isActive:false
      }
    })
    return {
      success: true,
      message:"Subscription plan deleted"
    }
  }
}
