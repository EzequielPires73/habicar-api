import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VehiclesVersionsService } from './vehicles-versions.service';
import { CreateVehiclesVersionDto } from './dto/create-vehicles-version.dto';
import { UpdateVehiclesVersionDto } from './dto/update-vehicles-version.dto';

@Controller('vehicles-versions')
export class VehiclesVersionsController {
  constructor(private readonly vehiclesVersionsService: VehiclesVersionsService) {}

  @Post()
  create(@Body() createVehiclesVersionDto: CreateVehiclesVersionDto) {
    return this.vehiclesVersionsService.create(createVehiclesVersionDto);
  }

  @Get()
  findAll() {
    return this.vehiclesVersionsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vehiclesVersionsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVehiclesVersionDto: UpdateVehiclesVersionDto) {
    return this.vehiclesVersionsService.update(+id, updateVehiclesVersionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.vehiclesVersionsService.remove(+id);
  }
}
