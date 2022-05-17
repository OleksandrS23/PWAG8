import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { MongooseModule}  from '@nestjs/mongoose';
import { VehicleTypeModule } from './vehicleType/vehicleType.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { AuthModule } from './auth/auth.module';
import { WalletsModule } from './wallets/wallets.module';
import 'dotenv/config'

@Module({
  imports: [
    UsersModule,
    VehiclesModule,
    VehicleTypeModule,
    AuthModule,
    MongooseModule.forRoot(process.env.CONNECTION_STRING),
    WalletsModule,]
})
export class AppModule {}