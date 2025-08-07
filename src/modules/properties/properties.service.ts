import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property } from './entities/property.entity';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { Address } from '../address/entities/address.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property)
    private readonly propertyRepository: Repository<Property>,

    @InjectRepository(Address)
    private readonly addressRepository: Repository<Address>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async create(createPropertyDto: CreatePropertyDto): Promise<Property> {
    const {
      address,
      publishedById,
      ...propertyData
    } = createPropertyDto;

    const user = await this.userRepository.findOneBy({ id: publishedById });
    if (!user) {
      throw new NotFoundException(`Usuário com ID ${publishedById} não encontrado`);
    }

    const newAddress = this.addressRepository.create({...address, state: {id: +address.stateId}, city: {id: +address.cityId}});
    await this.addressRepository.save(newAddress);

    const property = this.propertyRepository.create({
      ...propertyData,
      address: newAddress,
      publishedBy: user,
    });

    return this.propertyRepository.save(property);
  }

  async findAll(): Promise<Property[]> {
    return this.propertyRepository.find({
      relations: {
        address: {
          city: { state: true},
        },
        publishedBy: true,
      },
      order: { title: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Property> {
    const property = await this.propertyRepository.findOne({
      where: { id },
      relations: {
        address: {
          city: true,
          state: true,
        },
        publishedBy: true,
      },
      select: {
        publishedBy: { name: true, email: true, id: true }
      }
    });

    if (!property) {
      throw new NotFoundException(`Imóvel com ID ${id} não encontrado`);
    }

    return property;
  }

  async update(id: string, updateDto: UpdatePropertyDto): Promise<Property> {
    const property = await this.propertyRepository.findOne({
      where: { id },
      relations: ['address'],
    });

    if (!property) {
      throw new NotFoundException(`Imóvel com ID ${id} não encontrado`);
    }

    if (updateDto.address) {
      const updatedAddress = this.addressRepository.merge(
        property.address,
        updateDto.address,
      );
      await this.addressRepository.save(updatedAddress);
    }

    const updatedProperty = this.propertyRepository.merge(property, updateDto);
    return this.propertyRepository.save(updatedProperty);
  }

  async remove(id: string): Promise<void> {
    const property = await this.propertyRepository.findOneBy({ id });

    if (!property) {
      throw new NotFoundException(`Imóvel com ID ${id} não encontrado`);
    }

    await this.propertyRepository.remove(property);
  }
}
