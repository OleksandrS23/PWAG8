import { IsBoolean, IsOptional, Length } from 'class-validator';

export class UpdateWalletDto {
  @IsOptional()
  @Length(4, 150)
  name?: string;

  @IsOptional()
  @Length(0, 150)
  value?: string;

  @IsOptional()
  @IsBoolean()
  default?: Boolean;
}