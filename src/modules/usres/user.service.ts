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

    update(id: number, updateUserDto: Partial<User>){
        const user = this.users.find(u => u.id == id)
        console.log(user);
        

        if (!user) {
            return {
                message: 'User not found'}
        }
        
        const userUpdated = Object.assign(user, updateUserDto)
        // console.log(userUpdated);
        

        return {
            message: 'User updated successfully'
        }
    }
}
