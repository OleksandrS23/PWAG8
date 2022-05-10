import { Module } from '@nestjs/common';
import { PositionsService } from './positions.service';
import { PositionsController } from './positions.controller';
import { VehicleModule } from 'src/vehicle/vehicle.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Position, PositionSchema } from './schemas/position.schema';

@Module({
  controllers: [PositionsController],
  providers: [PositionsService],
  imports: [
    VehicleModule,
    MongooseModule.forFeature([
      { name: Position.name, schema: PositionSchema },
    ]),
  ],
})
export class PositionsModule {}
