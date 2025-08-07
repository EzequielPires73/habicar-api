import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private usersRepository: Repository<User>) { }

  async create(createUserDto: CreateUserDto) {
    try {
      const user = this.usersRepository.create(createUserDto);

      return {
        success: true,
        data: await this.usersRepository.save(user),
      }
    } catch (error) {
      return error;
    }
  }

  findAll() {
    return `This action returns all users`;
  }

  async findOne(value: string) {
    try {
      const exists = await this.usersRepository.findOne({ where: [{ id: value, }, { email: value, }] });
      if (!exists) throw new NotFoundException(`Usuário ${value} não foi encontrado.`);

      const {password, ...rest} = exists;

      return {
        success: true,
        data: rest,
      }
    } catch (error) {
      return error;
    }
  }

  async findOneByAuth(value: string) {
    const exists = await this.usersRepository.findOne({ where: [{ id: value, }, { email: value, }] });
    if (!exists) return null;
    return exists;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
