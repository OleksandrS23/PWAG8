import { Module } from '@nestjs/common';
import { VehicleTypeService } from './vehicleType.service';
import { VehicleTypeController } from './vehicleType.controller';

@Module({
  controllers: [VehicleTypeController],
  providers: [VehicleTypeService]
})
export class VehicleTypeModule {}
