import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { MongooseModule}  from '@nestjs/mongoose';
import { VehicleTypeModule } from './vehicleType/vehicleType.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import 'dotenv/config'

@Module({
  imports: [
    UsersModule,
    VehiclesModule,
    VehicleTypeModule,
    MongooseModule.forRoot(process.env.CONNECTION_STRING),]
})
export class AppModule {}