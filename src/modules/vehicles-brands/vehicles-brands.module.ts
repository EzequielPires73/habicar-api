import { Module } from '@nestjs/common';
import { VehiclesBrandsService } from './vehicles-brands.service';
import { VehiclesBrandsController } from './vehicles-brands.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehiclesBrand } from './entities/vehicles-brand.entity';
import { VehiclesModel } from '../vehicles-models/entities/vehicles-model.entity';
import { VehiclesVersion } from '../vehicles-versions/entities/vehicles-version.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VehiclesBrand, VehiclesModel, VehiclesVersion])],
  controllers: [VehiclesBrandsController],
  providers: [VehiclesBrandsService],
})
export class VehiclesBrandsModule {}
