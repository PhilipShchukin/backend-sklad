import { CodeStatus } from '@/prisma/generated';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsString,
  ValidateNested,
} from 'class-validator';

export class ProductDto {
  @IsString()
  code: string;

  @IsString()
  akciz: string;
}

export class BoxUnitDto {
  @IsString()
  name: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductDto)
  products: ProductDto[];
}
// export class BoxUnitDto {
//   @IsString()
//   name: string;

//   @IsArray()
//   @IsString({ each: true })
//   products: string[];
// }

export class PalletUnitDto {
  @IsString()
  name: string;

  @IsArray()
  @IsString({ each: true })
  boxes: string[];
}

export class UnitsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BoxUnitDto)
  boxes: BoxUnitDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PalletUnitDto)
  pallets: PalletUnitDto[];
}

// export class CreatePackagingDto {
//   //   @IsDate({ message: 'Неверный формат даты начала фасовки' })
//   StartDate: string;

//   //   @IsDate({ message: 'Неверный формат даты окочнчания фасовки' })
//   EndDate: string;

//   @IsString()
//   agent: string;

//   @IsString()
//   ManufactureDate: string;

//   @IsString()
//   BBD: string;

//   @IsString()
//   Batch: string;

//   @IsString({ message: 'Имя должно быть строчкой' })
//   Name: string;

//   @IsString()
//   description: string;
//   // @IsEnum(ReportStatus)
//   // status: ReportStatus;

//   @ValidateNested()
//   @Type(() => UnitsDto)
//   units: UnitsDto;
// }

export class CreatePackagingDto {
  //   @IsDate({ message: 'Неверный формат даты начала фасовки' })
  // StartDate: string;

  //   @IsDate({ message: 'Неверный формат даты окончания фасовки' })
  // EndDate: string;

  @IsString()
  fullName: string;

  @IsString()
  productBarcode: string;

  @IsString()
  volume: string;

  @IsString()
  contractorEgaisId: string;

  // @IsString()
  // externalCode: string;

  @IsString()
  expirationDate: string;

  @IsString()
  alcoholPercent: string;

  @IsString()
  labelBox: string;

  @IsString()
  labelPallet: string;

  @IsString()
  agent: string;

  @IsString()
  batch: string;

  @IsString()
  date_manufacture: string;

  @IsString()
  production_plan: string;

  @IsString()
  order_number: string;

  @IsString()
  quality_certificate: string;

  @IsString()
  pieces_per_package: string;

  @IsString()
  packaging_per_pallet: string;

  @IsString()
  labels_per_box: string;

  @IsString()
  labels_per_pallet: string;

  @IsString({ message: 'Имя должно быть строчкой' })
  name: string;

  // @IsString()
  // description: string;

  @IsString()
  NL: string;

  @IsString()
  adInfo1: string;

  @IsString()
  adInfo2: string;

  @IsString()
  operatingHours: string;

  @IsString()
  db: string;

  @IsString()
  docId: string;

  // @IsEnum(ReportStatus)
  // status: ReportStatus;

  @ValidateNested()
  @Type(() => UnitsDto)
  units: UnitsDto;
}

export class ChangePalletStatusDto {
  @IsInt()
  palletNumber: number;

  @IsString()
  reportId: string;

  @IsEnum(CodeStatus)
  status: CodeStatus;
}

export class DeletePalletDto {
  @IsInt()
  palletNumber: number;

  @IsString()
  reportId: string;
}
export class UnpackPalletDto extends DeletePalletDto {}
