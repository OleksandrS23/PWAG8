import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { MongooseModule } from '@nestjs/mongoose';
import { VehicleTypeModule } from './vehicleType/vehicleType.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { AuthModule } from './auth/auth.module';
import { WalletsModule } from './wallets/wallets.module';
import { PositionsModule } from './positions/positions.module';
import { RotesModule } from './rotes/rotes.module';
import { AreaModule } from './areas/aeras.module';
import 'dotenv/config';

@Module({
  imports: [
    UsersModule,
    VehicleTypeModule,
    VehiclesModule,
    RotesModule,
    PositionsModule,
    AreaModule,
    AuthModule,
    WalletsModule,
    MongooseModule.forRoot(process.env.CONNECTION_STRING),
  ],
})
export class AppModule {}
