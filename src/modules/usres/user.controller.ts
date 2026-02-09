import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/user.create.dto';
import { UpdateUserDto } from './dto/user.update.dto';
import { User } from './interfaces/user.interface';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get()
    getAllUsers(): User[] {
        return this.userService.getAllUsers();
    }

    @Post()
    create(@Body() createUserDto: CreateUserDto){
        return this.userService.create(createUserDto)
    }

    @Put(":id")
    update(
        @Param("id", ParseIntPipe) id: number,
        @Body() updateUserDto:UpdateUserDto
    ){

        
        return this.userService.update(id, updateUserDto)
    }

    @Delete(":id")
    delete(
        @Param("id", ParseIntPipe) id: number,){
            return this.userService.delete(id)
        }
}