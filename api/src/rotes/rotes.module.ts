import { forwardRef, Module } from '@nestjs/common';
import { RotesService } from './rotes.service';
import { RotesController } from './rotes.controller';
import { Rote, RoteSchema } from './schema/rote.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from 'src/users/users.module';
import { VehiclesModule } from 'src/vehicles/vehicles.module';
import { PositionsModule } from 'src/positions/positions.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Rote.name, schema: RoteSchema }]),
    UsersModule,
    forwardRef(() => VehiclesModule),
    forwardRef(() => PositionsModule),
  ],
  controllers: [RotesController],
  providers: [RotesService],
  exports: [RotesService],
})
export class RotesModule {}
