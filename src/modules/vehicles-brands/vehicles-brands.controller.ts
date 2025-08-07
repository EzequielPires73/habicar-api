import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VehiclesBrandsService } from './vehicles-brands.service';
import { CreateVehiclesBrandDto } from './dto/create-vehicles-brand.dto';
import { UpdateVehiclesBrandDto } from './dto/update-vehicles-brand.dto';

@Controller('vehicles-brands')
export class VehiclesBrandsController {
  constructor(private readonly vehiclesBrandsService: VehiclesBrandsService) {}

  @Get('migrate')
  migrate() {
    return this.vehiclesBrandsService.migrateVehicleBrand();
  }

  @Get()
  findAll() {
    return this.vehiclesBrandsService.findAll();
  }
  
  @Get(':brand/models')
  findModels(@Param('brand') brand: string) {
    return this.vehiclesBrandsService.findModels(+brand);
  }

  @Get(':brand/models/:model/versions')
  findVersions(@Param('brand') brand: string, @Param('model') model: string,) {
    return this.vehiclesBrandsService.findVersions(+brand, model);
  }
}
