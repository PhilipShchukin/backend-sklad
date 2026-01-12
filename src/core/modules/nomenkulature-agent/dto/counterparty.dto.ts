import { PartialType } from '@nestjs/mapped-types';
import { IsArray, IsOptional, IsString } from 'class-validator';

export class CreateCounterpartyDto {
  @IsString()
  code: string;

  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  displayName?: string;

  @IsString()
  exportFormat: string; // Тип формата выгрузки

  @IsString()
  barcodeType: string; // Тип штрихкода палеты

  @IsString()
  fileNameFormat: string; // Тип формирования имени файла

  @IsOptional()
  @IsString()
  lineNumber?: string; // № линии

  @IsOptional()
  @IsString()
  contractorEgaisId?: string; // Ид. контрагента в ЕГАИС

  @IsOptional()
  @IsString()
  shipperEgaisId?: string; // Ид. грузоотправителя в ЕГАИС

  @IsOptional()
  @IsString()
  shipperName?: string; // Название грузоотправителя

  @IsOptional()
  @IsString()
  recipientEgaisId?: string; // Ид. грузополучателя в ЕГАИС

  @IsOptional()
  @IsString()
  recipientName?: string; // Название грузополучателя

  @IsOptional()
  @IsString()
  ssccExtension?: string; // Цифра расширения SSCC

  @IsOptional()
  @IsString()
  gs1Code?: string; // Международный регистрационный номер предприятия в системе GS1

  @IsOptional()
  @IsString()
  additionalInfo?: string; // Дополнительная информация

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  egaisIds?: string[]; // Ид. в ЕГАЧ (массив)
}

export class UpdateCounterpartyDto extends PartialType(CreateCounterpartyDto) {}
