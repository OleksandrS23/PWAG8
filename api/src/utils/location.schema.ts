import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsDefined,
  IsIn,
  IsNotEmpty,
  IsNumber,
} from 'class-validator';

export class Location {
  @IsDefined()
  @IsNotEmpty()
  @IsIn(['Point'])
  type: string;

  @IsDefined()
  @IsNotEmpty()
  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  @IsNumber({}, { each: true })
  coordinates: number[];
}
