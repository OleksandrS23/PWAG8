import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { MongooseModule}  from '@nestjs/mongoose';
import { VehicleTypeModule } from './vehicleType/vehicleType.module';
import { VehicleModule } from './vehicle/vehicle.module';
import 'dotenv/config'

@Module({
  imports: [
    UsersModule,
    VehicleModule,
    VehicleTypeModule,
    MongooseModule.forRoot(process.env.CONNECTION_STRING),]
})
export class AppModule {}