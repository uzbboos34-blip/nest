import { Body, Controller, Delete, Get, InternalServerErrorException, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateUsersDto } from '../users/dto/create.users.dto';
import { CreateOrdersDto } from './dto/create.orders.dto';

@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) {}

    @Get()
    getAllOrders() {
        try {
            return this.ordersService.getAllOrders();
        } catch (error) {
            throw new InternalServerErrorException();
        }
    }

    @Post()
    create(@Body() body: CreateOrdersDto){
        try {
            return this.ordersService.create(body)
        } catch (error) {
            throw new InternalServerErrorException()
        }
    }

    @Put(":id")
    update(@Param("id", ParseIntPipe) id: number, @Body() body: CreateOrdersDto){
        try {
            return this.ordersService.update(id, body)
        } catch (error) {
            throw new InternalServerErrorException()
        }
    }

    @Delete(":id")
    delete(@Param("id", ParseIntPipe) id: number){
        try {
            return this.ordersService.delete(id)
        } catch (error) {
            throw new InternalServerErrorException()
        }
    }
}
