import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) {}

    async getAllUsers() {
        return await this.prisma.user.findMany();
    }

    async create(body) {
        await this.prisma.user.create({ data: body });
        return {
            message: 'User created successfully',
        };
    }

    async update(id: number, body) {
        const user = await this.prisma.user.findUnique({ where: { id } });
        if (!user) {
            throw new BadRequestException('User not found');
        }
        await this.prisma.user.update({
            where: { id },
            data: body,
        });
        return {
            message: 'User updated successfully',
        };
    }

    async delete(id: number) {
        const user = await this.prisma.user.findUnique({ where: { id } });
        if (!user) {
            throw new BadRequestException('User not found');
        }
        await this.prisma.user.delete({ where: { id } });
        return {
            message: 'User deleted successfully',
        };
    }
}
