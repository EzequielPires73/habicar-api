import { Module } from '@nestjs/common';
import { VehiclesVersionsService } from './vehicles-versions.service';
import { VehiclesVersionsController } from './vehicles-versions.controller';

@Module({
  controllers: [VehiclesVersionsController],
  providers: [VehiclesVersionsService],
})
export class VehiclesVersionsModule {}
