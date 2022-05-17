import { Module } from '@nestjs/common';
import { VehicleTypeService } from './vehicleType.service';
import { VehicleTypeController } from './vehicleType.controller';
import { VehicleType, VehicleTypeSchema } from './schema/vehicleType.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { VehiclesService } from 'src/vehicles/vehicles.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: VehicleType.name, schema: VehicleTypeSchema },
    ]),
  ],
  controllers: [VehicleTypeController],
  providers: [VehicleTypeService],
  exports: [VehiclesService],
})
export class VehicleTypeModule {}
