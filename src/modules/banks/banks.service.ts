import { Injectable } from '@nestjs/common';
import { CreateBankDto } from './dto/create-bank.dto';
import { UpdateBankDto } from './dto/update-bank.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Bank } from './entities/bank.entity';
import { Repository } from 'typeorm';
import axios from 'axios';

@Injectable()
export class BanksService {
  constructor(@InjectRepository(Bank) private bankRepository: Repository<Bank>) {}

  async migrate() {
    const banks = await axios.get('https://brasilapi.com.br/api/banks/v1').then(res => res.data);
    for (const bank of banks) {
      const exist = await this.bankRepository.findOne({ where: { code: bank.code } });
      if (!exist) {
        const data = this.bankRepository.create({
          code: bank.code,
          fullName: bank.fullName,
          ispb: bank.ispb,
          name: bank.name,
        });

        await this.bankRepository.save(data);
      } 
    }

    const [data, total] = await this.bankRepository.findAndCount({ order: { name: 'ASC' } });

    return {
      success: true,
      total,
      data
    }
  }

  create(createBankDto: CreateBankDto) {
    return 'This action adds a new bank';
  }

  findAll() {
    return `This action returns all banks`;
  }

  findOne(id: number) {
    return `This action returns a #${id} bank`;
  }

  update(id: number, updateBankDto: UpdateBankDto) {
    return `This action updates a #${id} bank`;
  }

  remove(id: number) {
    return `This action removes a #${id} bank`;
  }
}
