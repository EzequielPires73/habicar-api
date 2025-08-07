import { HttpException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateStateDto } from './dto/create-state.dto';
import { UpdateStateDto } from './dto/update-state.dto';
import { State } from './entities/state.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import axios from 'axios';
import { City } from '../cities/entities/city.entity';

@Injectable()
export class StatesService {
  constructor(
    @InjectRepository(State) private stateRepository: Repository<State>,
    @InjectRepository(City) private cityRepository: Repository<City>,
  ) { }

  async migrateIbge() {
    const states = await axios.get('https://brasilapi.com.br/api/ibge/uf/v1').then(res => res.data);
    for (const state of states) {
      const exist = await this.stateRepository.findOne({ where: { abbreviation: state.sigla } });
      if (!exist) {
        const data = this.stateRepository.create({
          name: state.nome,
          abbreviation: state.sigla,
          apiValue: state.id,
        });

        const stateSaved = await this.stateRepository.save(data);
        await this.migrateCitiesByIBGE(stateSaved);
      } else {
        await this.migrateCitiesByIBGE(exist);
      }
    }

    const [data, total] = await this.stateRepository.findAndCount({ order: { name: 'ASC' } });

    return {
      success: true,
      total,
      data
    }
  }

  async migrateCitiesByIBGE(state: State) {
    const cities = await axios.get(`https://brasilapi.com.br/api/ibge/municipios/v1/${state.abbreviation}?providers=dados-abertos-br,gov,wikipedia`).then(res => res.data);
    for (const city of cities) {
      const exist = await this.cityRepository.findOne({ where: { codeIbge: city.codigo_ibge } });
      if (!exist) {
        const data = this.cityRepository.create({
          name: city.nome,
          codeIbge: city.codigo_ibge,
          state: state,
        });

        await this.cityRepository.save(data);
      }
    }
  }

  create(createStateDto: CreateStateDto) {
    return 'This action adds a new state';
  }

  async findAll() {
    try {
      const [data, total] = await this.stateRepository.findAndCount({ order: { name: 'ASC' } });

    return {
      success: true,
      total,
      data
    }
    } catch (error) {
      throw new InternalServerErrorException('Erro ao buscar estados');
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} state`;
  }

  update(id: number, updateStateDto: UpdateStateDto) {
    return `This action updates a #${id} state`;
  }

  remove(id: number) {
    return `This action removes a #${id} state`;
  }
}
