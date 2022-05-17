import { Module } from '@nestjs/common';
import { RotesService } from './rotes.service';
import { RotesController } from './rotes.controller';
import { Rote, RoteSchema } from './schema/rote.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Rote.name, schema: RoteSchema }]),
  ],
  controllers: [RotesController],
  providers: [RotesService],
  exports: [RotesService],
})
export class RotesModule {}
