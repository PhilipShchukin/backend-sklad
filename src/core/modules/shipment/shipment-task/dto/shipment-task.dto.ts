import { CollectStatus, Currency, ShipStatus } from '@/prisma/generated';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CreateShipmentProductDto } from '../../shipment-product/dto/create-shipment-product.dto';

export class CreateShipmentTaskDto {
  @IsString()
  group: string;

  @IsString()
  shippingDoc: string;

  @IsOptional()
  @IsString()
  nomerTn?: string;

  @IsString()
  country: string;

  @IsInt()
  agent: number;

  @IsOptional()
  @IsString()
  contract?: string;

  @IsEnum(Currency)
  currency: Currency;

  @IsDateString()
  operationDate: string;

  @IsOptional()
  @IsDateString()
  plannedDate?: string;

  @IsOptional()
  @IsEnum(CollectStatus)
  statusCollect?: CollectStatus;

  @IsOptional()
  @IsEnum(ShipStatus)
  statusShip?: ShipStatus;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateShipmentProductDto)
  products: CreateShipmentProductDto[];
}
