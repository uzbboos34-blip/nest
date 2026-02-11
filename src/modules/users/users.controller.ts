import { Body, Controller, Delete, Get, HttpException, InternalServerErrorException, Param, ParseIntPipe, Post, Put, UseFilters } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUsersDto } from './dto/create.users.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Get()
    async getAllUsers(){
        try {
            return await this.usersService.getAllUsers()
        } catch (error) {
            throw new InternalServerErrorException()
        }
    }

    @Post()
    async create(@Body() body: CreateUsersDto){
        try {
            return await this.usersService.create(body)
        } catch (error) {
            throw new InternalServerErrorException()
        }
    }

    @Put(":id")
    async update(@Param("id", ParseIntPipe) id: number, @Body() body: CreateUsersDto){
        try {
            return await this.usersService.update(id, body)
        } catch (error) {
            throw new InternalServerErrorException()
        }
    }

    @Delete(":id")
    async delete(@Param("id", ParseIntPipe) id: number){
        try {
            return await this.usersService.delete(id)
        } catch (error) {
            throw new InternalServerErrorException()
        }
    }
}
