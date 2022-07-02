import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document } from 'mongoose';
export enum userType {
  Admin = 'Admin',
  User = 'User',
}
@Schema({ timestamps: true })
export class User extends Document {
  @ApiProperty({
    description: 'Email of the User',
    type: String,
    default: 'test@test.com',
  })
  @Prop({ unique: true })
  email: string;

  @ApiProperty({
    description: 'Birthday Date',
    type: String,
    default: '1995-05-28',
  })
  @Prop()
  date: Date;

  @ApiProperty({
    description: 'Name User',
    type: String,
    default: 'User Name',
  })
  @Prop()
  name: string;

  @ApiProperty({
    description: 'Password',
    type: String,
    default: 'XYZ',
  })
  @Prop()
  password: string;

  @ApiProperty({
    description: 'User Type',
    type: String,
    default: 'Admin',
  })
  @Prop()
  userType: userType;

  @ApiProperty({
    description: 'Unique identifier of the User in Firebase',
    type: String,
    default: 'asdawer212343fqe',
  })
  @Prop()
  myHash?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
