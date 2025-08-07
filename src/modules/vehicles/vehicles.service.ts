import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './entities/vehicle.entity';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { VehiclesModel } from '../vehicles-models/entities/vehicles-model.entity';
import { VehiclesVersion } from '../vehicles-versions/entities/vehicles-version.entity';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehicleRepository: Repository<Vehicle>,

    @InjectRepository(VehiclesModel)
    private readonly modelRepository: Repository<VehiclesModel>,

    @InjectRepository(VehiclesVersion)
    private readonly versionRepository: Repository<VehiclesVersion>,
  ) {}

  async create(createDto: CreateVehicleDto) {
    const { modelId, versionId, ...vehicleData } = createDto;

    const model = await this.modelRepository.findOneBy({ id: modelId });
    if (!model) {
      throw new NotFoundException(`Modelo com ID ${modelId} não encontrado`);
    }

    const version = await this.versionRepository.findOneBy({ id: versionId });
    if (!version) {
      throw new NotFoundException(`Versão com ID ${versionId} não encontrada`);
    }

    const vehicle = this.vehicleRepository.create({
      ...vehicleData,
      model,
      version,
    });

    return await this.vehicleRepository.save(vehicle);
  }

  async findAll(): Promise<Vehicle[]> {
    return this.vehicleRepository.find({
      relations: {
        model: {
          brand: true,
        },
        version: {
          brand: true,
        },
      },
      order: {
        title: 'ASC',
      },
    });
  }

  async findOne(id: string): Promise<Vehicle> {
    const vehicle = await this.vehicleRepository.findOne({
      where: { id },
      relations: {
        model: {
          brand: true,
        },
        version: {
          brand: true,
        },
      },
    });

    if (!vehicle) {
      throw new NotFoundException(`Veículo com ID ${id} não encontrado`);
    }

    return vehicle;
  }

  async update(id: string, updateDto: UpdateVehicleDto): Promise<Vehicle> {
    const vehicle = await this.vehicleRepository.findOne({
      where: { id },
      relations: ['model', 'version'],
    });

    if (!vehicle) {
      throw new NotFoundException(`Veículo com ID ${id} não encontrado`);
    }

    if (updateDto.modelId) {
      const model = await this.modelRepository.findOneBy({ id: updateDto.modelId });
      if (!model) {
        throw new NotFoundException(`Modelo com ID ${updateDto.modelId} não encontrado`);
      }
      vehicle.model = model;
    }

    if (updateDto.versionId) {
      const version = await this.versionRepository.findOneBy({ id: updateDto.versionId });
      if (!version) {
        throw new NotFoundException(`Versão com ID ${updateDto.versionId} não encontrada`);
      }
      vehicle.version = version;
    }

    const updatedVehicle = this.vehicleRepository.merge(vehicle, updateDto);
    return this.vehicleRepository.save(updatedVehicle);
  }

  async remove(id: string): Promise<void> {
    const vehicle = await this.vehicleRepository.findOneBy({ id });

    if (!vehicle) {
      throw new NotFoundException(`Veículo com ID ${id} não encontrado`);
    }

    await this.vehicleRepository.remove(vehicle);
  }
}
