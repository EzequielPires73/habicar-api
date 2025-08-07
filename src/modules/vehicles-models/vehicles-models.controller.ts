import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VehiclesModelsService } from './vehicles-models.service';
import { CreateVehiclesModelDto } from './dto/create-vehicles-model.dto';
import { UpdateVehiclesModelDto } from './dto/update-vehicles-model.dto';

@Controller('vehicles-models')
export class VehiclesModelsController {
  constructor(private readonly vehiclesModelsService: VehiclesModelsService) {}

  @Post()
  create(@Body() createVehiclesModelDto: CreateVehiclesModelDto) {
    return this.vehiclesModelsService.create(createVehiclesModelDto);
  }

  @Get()
  findAll() {
    return this.vehiclesModelsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vehiclesModelsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVehiclesModelDto: UpdateVehiclesModelDto) {
    return this.vehiclesModelsService.update(+id, updateVehiclesModelDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.vehiclesModelsService.remove(+id);
  }
}
