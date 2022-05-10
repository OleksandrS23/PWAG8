import { Length, Min } from 'class-validator';

export class CreateVehicleTypeDto {
  @Length(5, 20)
  nome: string;

  @Length(5, 50)
  descricao: string;
  
  @Min(0)
  valor: number;
}