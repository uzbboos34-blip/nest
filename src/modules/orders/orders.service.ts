import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class OrdersService {
    constructor(private readonly prisma: PrismaService) {}

    async getAllOrders() {
        return await this.prisma.order.findMany({
            include: {
                users: true
        }});
    }

    async create(body) {
        await this.prisma.order.create({ data: body });
        return {
            message: 'Order created successfully',
        };
    }

    async update(id: number, body) {
        const order = await this.prisma.order.findUnique({ where: { id } });
        if (!order) {
            throw new BadRequestException('Order not found');
        }
        await this.prisma.order.update({
            where: { id },
            data: body,
        });
        return {
            message: 'Order updated successfully',
        };
    }

    async delete(id: number) {
        const order = await this.prisma.order.findUnique({ where: { id } });
        if (!order) {
            throw new BadRequestException('Order not found');
        }
        await this.prisma.order.delete({ where: { id } });
        return {
            message: 'Order deleted successfully',
        };
    }
}
