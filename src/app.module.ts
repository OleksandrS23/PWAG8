import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { MongooseModule } from '@nestjs/mongoose';
import { VehicleTypeModule } from './vehicleType/vehicleType.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import 'dotenv/config';
import { RotesModule } from './rotes/rotes.module';
import { PositionsModule } from './positions/positions.module';
import { AreaModule } from './areas/areas.module';

@Module({
  imports: [
    UsersModule,
    VehiclesModule,
    VehicleTypeModule,
    RotesModule,
    PositionsModule,
    AreaModule,
    MongooseModule.forRoot(process.env.CONNECTION_STRING),
  ],
})
export class AppModule {}
