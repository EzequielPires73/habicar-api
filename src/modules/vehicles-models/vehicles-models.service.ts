import { Injectable } from '@nestjs/common';
import { CreateVehiclesModelDto } from './dto/create-vehicles-model.dto';
import { UpdateVehiclesModelDto } from './dto/update-vehicles-model.dto';

@Injectable()
export class VehiclesModelsService {
  create(createVehiclesModelDto: CreateVehiclesModelDto) {
    return 'This action adds a new vehiclesModel';
  }

  findAll() {
    return `This action returns all vehiclesModels`;
  }

  findOne(id: number) {
    return `This action returns a #${id} vehiclesModel`;
  }

  update(id: number, updateVehiclesModelDto: UpdateVehiclesModelDto) {
    return `This action updates a #${id} vehiclesModel`;
  }

  remove(id: number) {
    return `This action removes a #${id} vehiclesModel`;
  }
}
