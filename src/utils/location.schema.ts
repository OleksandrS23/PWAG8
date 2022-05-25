import { Prop } from '@nestjs/mongoose';

export class Location {
  @Prop({ enum: ['Point'] })
  type: string;

  @Prop()
  coordinates: [number, number];
}
