import { Module } from '@nestjs/common';
import { VehicleTypeService } from './vehicleType.service';
import { VehicleTypeController } from './vehicleType.controller';
import { VehicleType, VehicleTypeSchema } from './schema/vehicleType.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: VehicleType.name, schema: VehicleTypeSchema },
    ]),
    UsersModule,
  ],
  controllers: [VehicleTypeController],
  providers: [VehicleTypeService],
})
export class VehicleTypeModule {}
