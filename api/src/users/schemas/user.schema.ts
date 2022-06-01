import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
export enum userType {
  Admin = 'Admin',
  User = 'User',
}
@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ unique: true })
  email: string;

  @Prop()
  date: Date;

  @Prop()
  name: string;

  @Prop()
  password: string;

  @Prop()
  userType: userType;

  @Prop()
  myHash?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
