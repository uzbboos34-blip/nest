import { Injectable } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import * as bcrypt from 'bcrypt'

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService){}

  async getOneUser({id, email}: {id: number, email: string}) {
    return await this.prisma.user.findFirst({
      where: {
        id
      },
      select: {
        id: true,
        username: true,
        email: true,
        age: true
      }
    })
    
  }

  async update(id: number, body: UpdateUserDto) {
    const data: any = {
      username: body.username,
      email: body.email,
      age: body.age,
    };

    if (body.password) {
      console.log(body.password);
      
      data.password = await bcrypt.hash(body.password, 10);

      console.log(data.password);
      
    }

    await this.prisma.user.update({
      where: { id },
      data,
    });

    return {
        message: 'User updated successfully',
    };
}


  async delete(id: number) {
    await this.prisma.user.delete({where: {id}})

    return{
      message:"User delete successfully"
    }
  }
}
