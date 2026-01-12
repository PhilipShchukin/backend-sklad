import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsString } from 'class-validator';

// class ManufacturerVolumeDto {
//   @IsNumber()
//   volume: number;

//   @IsNumber()
//   strength: number;

//   @IsString()
//   manufacturer: string;
// }

export class CreateNomenclatureDto {
  @IsString()
  code: string;

  @IsString()
  name: string;

  @IsString()
  displayName: string;

  @IsString()
  productBarcode: string;

  @IsString()
  volume: string;

  @IsString()
  egaisCode: string;

  @IsOptional()
  @IsString()
  externalCode?: string;

  @IsOptional()
  expirationDate?: string;

  @IsString()
  alcoholPercent: string;

  @IsOptional()
  @IsString()
  contractorId?: string;

  @IsOptional()
  @IsString()
  labelBox?: string;

  @IsOptional()
  @IsString()
  labelPallet?: string;

  @IsOptional()
  @IsString()
  adInfo1?: string;

  @IsOptional()
  @IsString()
  adInfo2?: string;
}

export class UpdateNomenclatureDto extends PartialType(CreateNomenclatureDto) {}
