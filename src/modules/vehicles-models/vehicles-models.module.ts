import { Module } from '@nestjs/common';
import { VehiclesModelsService } from './vehicles-models.service';
import { VehiclesModelsController } from './vehicles-models.controller';

@Module({
  controllers: [VehiclesModelsController],
  providers: [VehiclesModelsService],
})
export class VehiclesModelsModule {}
