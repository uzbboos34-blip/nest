import { Injectable } from '@nestjs/common';
import { User } from './interfaces/user.interface';

@Injectable()
export class UserService {
    private users: User[] = [];
    // private id = 1;
    getAllUsers() {
        return this.users;
    }

    create(createUserDto){
        this.users.push(createUserDto) 
        return {
            message: 'User created successfully'
        }
    }

    update(id: number, updateUserDto){
        const user = this.users.find(u => u.id == id)
        if (!user) {
            return {
                message: 'User not found'}
        }
        updateUserDto.name ? user.name = updateUserDto.name : user.name
        updateUserDto.age ? user.age = updateUserDto.age : user.age
        updateUserDto.password ? user.password = updateUserDto.password : user.password
        updateUserDto.phone ? user.phone = updateUserDto.phone : user.phone

        return {
            message: 'User updated successfully'
        }
    }

    delete(id: number){
        this.users = this.users.filter(u => u.id != id)
        return{
            message: 'User deleted successfully'
        }
    }
}
