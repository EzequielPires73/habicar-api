import { PartialType } from '@nestjs/mapped-types';
import { CreateVehiclesBrandDto } from './create-vehicles-brand.dto';

export class UpdateVehiclesBrandDto extends PartialType(CreateVehiclesBrandDto) {}
