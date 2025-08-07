import { Module } from '@nestjs/common';
import { VehiclesService } from './vehicles.service';
import { VehiclesController } from './vehicles.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehiclesModel } from '../vehicles-models/entities/vehicles-model.entity';
import { VehiclesVersion } from '../vehicles-versions/entities/vehicles-version.entity';
import { VehiclesBrand } from '../vehicles-brands/entities/vehicles-brand.entity';
import { Vehicle } from './entities/vehicle.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VehiclesModel, VehiclesVersion, VehiclesBrand, Vehicle])],
  controllers: [VehiclesController],
  providers: [VehiclesService],
})
export class VehiclesModule {}
