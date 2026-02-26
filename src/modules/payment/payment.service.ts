import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { PaymentStatus, Role, SubscriptionStatus } from '@prisma/client';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class PaymentService {
  constructor(private readonly prisma: PrismaService) {}  
  async create(payload: CreatePaymentDto, currentUser:{id:number, role:Role}) {
    const userSubscription = await this.prisma.userSubscription.findFirst({
      where:{
        user_id:currentUser.id
      },
      select:{
        id: true,
        status:true,
        subscriptionPlans:{
          select:{
            price:true
          }
        }
      }
    })
    if (!userSubscription) {
      throw new BadRequestException("Sizning subscriptioningiz allaqon active yoki mavjud emas");
    }
    if (userSubscription.status == "active") {
      throw new BadRequestException("Sizda Premium vaqti tugamagan")
    }
    
    if ((payload.amount != userSubscription!.subscriptionPlans.price)) {
      throw new BadRequestException(
      `To'lov miqdori noto'g'ri. To'lanishi kerak: ${userSubscription.subscriptionPlans.price} so'm`
    );
    }

    const payment = await this.prisma.payment.create({
      data: {
        ...payload,
        userSubscriptionId:userSubscription.id,
        status: PaymentStatus.pending
      }
    })
    return {
      success: true,
      // paymentId: payment.id,
      message:"Payment created"
    }
  }

  async confirmPayment(id: number, currentUser:{id: number, role:Role}) {
    const payment = await this.prisma.payment.findUnique({
      where:{id}
    })
    if (!payment) {
      throw new NotFoundException("Payment not found")
    }
    if (payment.status != PaymentStatus.pending) {
      throw new BadRequestException("Payment is not pending")
    }
    await this.prisma.payment.update({
      where:{id},
      data:{status:PaymentStatus.completed}
    })

    await this.prisma.userSubscription.update({
      where:{id:payment.userSubscriptionId},
      data:{status:SubscriptionStatus.active}
    })
    return {
      success: true,
      message:"Payment confirmed"
    }
  }

  async findAll(currentUser:{id:number, role: Role}) {
    if (currentUser.role != "USER") {
      const res = await this.prisma.payment.findMany()

      return {
        success: true,
        data: res
      }
    }

    const user = await this.prisma.user.findUnique({
      where:{id:currentUser.id},
      select:{
        userSubscriptions:{
          select:{
            id: true,
            status: true
          }
        }
      }
    })
    if (!user || user.userSubscriptions.length == 0) {
      throw new NotFoundException("User not found")
    }
    const payments = await this.prisma.payment.findMany({
      where:{ userSubscriptionId: user.userSubscriptions[0].id },
    })
    return {
      success: true,
      data: payments
    }
  }

  async findOne(id, currentUser:{id: number, role:Role}) {
    if (currentUser.role == "ADMIN" || currentUser.role == "SUPERADMIN") {
      const payment = await this.prisma.payment.findUnique({
        where:{id}
      })
      if (!payment) {
        throw new NotFoundException("Payment not found")
      }
      return {
        success: true,
        data: payment
      }
    }

    const user = await this.prisma.user.findFirst({
      where:{id:currentUser.id},
      select:{
        userSubscriptions:{
          select:{
            id: true,
            status: true
          }
        }
      }
    })
    if (!user) {
      throw new NotFoundException("User not found")
    }
    const payment = await this.prisma.payment.findFirst({
      where:{
        id,
        userSubscriptionId:user.userSubscriptions[0].id
      }
    })
    if (!payment) {
      throw new NotFoundException("Payment not found")
    }
    return {
      success: true,
      data: payment
    }

  }

}
