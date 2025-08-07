import { Injectable } from '@nestjs/common';
import { CreateVehiclesVersionDto } from './dto/create-vehicles-version.dto';
import { UpdateVehiclesVersionDto } from './dto/update-vehicles-version.dto';

@Injectable()
export class VehiclesVersionsService {
  create(createVehiclesVersionDto: CreateVehiclesVersionDto) {
    return 'This action adds a new vehiclesVersion';
  }

  findAll() {
    return `This action returns all vehiclesVersions`;
  }

  findOne(id: number) {
    return `This action returns a #${id} vehiclesVersion`;
  }

  update(id: number, updateVehiclesVersionDto: UpdateVehiclesVersionDto) {
    return `This action updates a #${id} vehiclesVersion`;
  }

  remove(id: number) {
    return `This action removes a #${id} vehiclesVersion`;
  }
}
