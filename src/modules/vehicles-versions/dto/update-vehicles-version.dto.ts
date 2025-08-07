import { PartialType } from '@nestjs/swagger';
import { CreateVehiclesVersionDto } from './create-vehicles-version.dto';

export class UpdateVehiclesVersionDto extends PartialType(CreateVehiclesVersionDto) {}
