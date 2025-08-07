import { PartialType } from '@nestjs/mapped-types';
import { CreateVehiclesModelDto } from './create-vehicles-model.dto';

export class UpdateVehiclesModelDto extends PartialType(CreateVehiclesModelDto) {}
