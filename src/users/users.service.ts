import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { User , UserRole } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async create(dto: CreateUserDto, role: UserRole) {
    const existing = await this.usersRepository.findOne({
      where: { phone: dto.phone },
    });
    if (existing) {
      throw new ConflictException('Phone number is already registered');
    }
    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = this.usersRepository.create({
      name: dto.name,
      phone: dto.phone,
      email: dto.email ?? null,
      role,
      passwordHash,
    });
    const saved = await this.usersRepository.save(user);

    return this.findOne(saved.id);
  }


  async findOne(id: string) {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  findByPhoneWithPassword(phone: string){
    return this.usersRepository.findOne({
        where: {phone},
        select: {id: true, name: true, phone: true, role: true, passwordHash: true}
    })
  }
}
