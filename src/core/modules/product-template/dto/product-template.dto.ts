import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';

import {
  IsArray,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class CreateProductTemplateDto {
  @IsString()
  @IsNotEmpty()
  gtin: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  manufactureDate?: string;

  @IsOptional()
  @IsString()
  bbd?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCertificateDto)
  certificates?: CreateCertificateDto[];
}

export class CreateCertificateDto {
  @IsString()
  @IsNotEmpty()
  type: string;

  @IsString()
  @IsNotEmpty()
  number: string;

  @IsDateString()
  certificateDate: string;
}

export class UpdateProductTemplateDto extends PartialType(
  CreateProductTemplateDto,
) {}
