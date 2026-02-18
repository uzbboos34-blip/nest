import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { GroupStatus} from '@prisma/client';
import { FindAllGroupsDto } from './dto/query.dto';

@Injectable()
export class GroupsService {
  constructor(private prisma: PrismaService) {}
  async create(payload: CreateGroupDto) {
    
    const timeToMinutes = (time: string) => {
      const [hours, minutes] = time.split(':').map(Number);
      return hours * 60 + minutes
    };

    const group = await this.prisma.groups.findFirst({
      where: {
        name: payload.name,
      },
    });

    if (group) {
      throw new ConflictException('Group already exists');
    }

    const teacher = await this.prisma.teachers.findFirst({
      where: {
        id: payload.teacher_id,
        status: GroupStatus.active
      },
    });

    if (!teacher) {
      throw new NotFoundException('Active teacher not found');
    }

    const existCourse = await this.prisma.courses.findFirst({
      where: {
        id: payload.course_id,
        status: GroupStatus.active
      },
    });

    if (!existCourse) {
      throw new NotFoundException('Active course not foundd');
    }

    const room = await this.prisma.rooms.findFirst({
      where: {
        id: payload.room_id, 
        status : GroupStatus.active
      },
    });

    if (!room) {
      throw new NotFoundException('Active room not found');
    }

    const startNew = timeToMinutes(payload.start_time);
    const endNew = startNew + existCourse.duration_hours * 60;

    const roomGroups = await this.prisma.groups.findMany({
      where: {
        room_id: payload.room_id,
        OR: [
          {status: GroupStatus.active},
          {status: GroupStatus.planned}
        ]
      },
      select: {
        start_time: true,
        course: {
          select: {
            duration_hours: true
          }
        }
      },
    })
    console.log(roomGroups);
    
    const RoomTime = roomGroups.some(el => {
      const start = timeToMinutes(el.start_time);
      const end = start + el.course.duration_hours * 60;
      console.log(start, end);
      
      return start < endNew && end > startNew
    })
    console.log(RoomTime);
    
    if (RoomTime) {
      throw new ConflictException('Room is already reserved');
    }
  
    await this.prisma.groups.create({
      data: {
        ...payload,
        start_date: new Date(payload.start_date),
      }
    });

    return {
      success: true,
      message: 'Group created successfully',
    };
  }

  async findAll(query: FindAllGroupsDto) {
    const where : any = {};

    if (query.status) {
      where.status = query.status;
    }

    if (query.name) {
      where.name = query.name;
    }

    if (query.description) {
      where.description = query.description;
    }

    if (query.start_date) {
      where.start_date = query.start_date;
    }

    if (query.week_day) {
      where.week_day = {has: query.week_day}
    }

    if (query.start_time) {
      where.start_time = query.start_time;
    }

    if (query.max_students) {
      where.max_students = query.max_students;
    }

    return await this.prisma.groups.findMany({
      where,
      select: {
        id: true,
        name: true,
        description: true,
        start_date: true,
        week_day: true,
        start_time: true,
        max_students: true,
        status:true,
        teacher: {
          select: {
            id: true,
            first_name: true,
            last_name: true,
            email: true,
            phone: true,
            address: true
          }
        },
        course: {
          select: {
            id: true,
            name: true,
            description: true,
            price: true,
            duration_month: true,
            duration_hours: true,
            level: true,
            status: true
          }
        },
        rooms: {
          select: {
            id: true,
            name: true,
            status: true
          }
        }
      }
    });
  }

  async findOne(id: number) {
    const group = await this.prisma.groups.findFirst({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        start_date: true,
        week_day: true,
        start_time: true,
        max_students: true,
        status:true,
        teacher: {
          select: {
            id: true,
            first_name: true,
            last_name: true,
            email: true,
            phone: true,
            address: true
          }
        },
        course: {
          select: {
            id: true,
            name: true,
            description: true,
            price: true,
            duration_month: true,
            duration_hours: true,
            level: true,
            status: true
          }
        },
        rooms: {
          select: {
            id: true,
            name: true,
            status: true
          }
        }
      }
    });

    if (!group) {
      throw new NotFoundException('Group not found');
    }
    return {
      success: true,
      data: group,
    };
  }

  async update(id: number, payload: UpdateGroupDto) {
    const existingGroup = await this.prisma.groups.findUnique({
      where: { id },
    });

    if (!existingGroup) {
      throw new NotFoundException('Group not found');
    }

    if (payload.name) {
      const group = await this.prisma.groups.findFirst({
        where: {
          name: payload.name,
          NOT: { id },
        },
      });

      if (group) {
        throw new ConflictException('Group already exists');
      }
    }

    if (payload.teacher_id) {
      const teacher = await this.prisma.teachers.findFirst({
        where: {
          id: payload.teacher_id,
          status: GroupStatus.active
        },
      });

      if (!teacher) {
        throw new NotFoundException('Active teacher not found');
      }
    }

    if (payload.course_id) {
      const course = await this.prisma.courses.findFirst({
        where: {
          id: payload.course_id,
          status: GroupStatus.active
        },
      });

      if (!course) {
        throw new NotFoundException('Active course not foundd');
      }
    }

    if (payload.room_id) {
      const room = await this.prisma.rooms.findFirst({
        where: {
          id: payload.room_id,
          status: GroupStatus.active,
        },
      });

      if (!room) {
        throw new NotFoundException('Active room not found');
      }
    }
    let data: any = { ...payload };

    if (payload.start_date) {
      data.start_date = new Date(payload.start_date);
    }

    await this.prisma.groups.update({
      where: { id },
      data: data,
    });
    return {
      success: true,
      message: 'Group updated successfully',
    };
  }

  async remove(id: number) {
    const group = await this.prisma.groups.findUnique({
      where: { id },
    });

    if (!group) {
      throw new NotFoundException('Group not found');
    }
    
    await this.prisma.groups.update({
      where: { id },
      data: {
        status: GroupStatus.cancelled
      },
    });
  }
}
