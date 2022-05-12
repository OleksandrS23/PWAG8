import { PartialType } from '@nestjs/mapped-types';
import { CreateVehicleTypeDto } from './create-vehicleType.dto';

export class UpdateVehicleTypeDto extends PartialType(CreateVehicleTypeDto) {}