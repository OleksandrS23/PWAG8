import { ApiProperty } from '@nestjs/swagger';
import { Length, Min } from 'class-validator';

export class CreateVehicleTypeDto {
  @ApiProperty({
    description: 'Vehicle Type Name',
    type: String,
    default: 'Bicicleta Simples',
  })
  @Length(5, 20)
  nome: string;

  @ApiProperty({
    description: 'Vehicle Type Description',
    type: String,
    default: 'Bicicleta de 1 passageiro',
  })
  @Length(5, 50)
  descricao: string;

  @ApiProperty({
    description: 'Vehicle Type Cost',
    type: Number,
    default: 0.5,
  })
  @Min(0)
  valor: number;
}
