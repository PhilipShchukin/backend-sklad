import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  Length,
  ValidateNested,
} from 'class-validator';
import { OrderStatusTypes } from './types';

class OrderItemDto {
  @IsNotEmpty()
  @IsNumber()
  count: number;

  @IsNotEmpty()
  @IsNumber()
  label_type: number;

  @IsNotEmpty()
  @IsNumber()
  date_manufacture: string;

  @IsNotEmpty()
  @IsNumber()
  date_expiration: string;

  @IsOptional()
  @IsString()
  comment?: string;

  @IsOptional()
  @IsNumber()
  typography_id?: number;

  @IsOptional()
  @IsString()
  typography_doc?: string;

  @IsOptional()
  @IsNumber()
  template_id?: number;
}

export class GroupOrderDto {
  @IsNotEmpty()
  @IsString()
  group: string;

  @IsNotEmpty()
  @IsObject()
  @ValidateNested()
  orders: Record<string, OrderItemDto>;
}

import { ApiProperty } from '@nestjs/swagger';

export class OrderStatusDto {
  @ApiProperty({ description: 'Номер накладной' })
  @IsString()
  nomerTn: string;

  @ApiProperty({ description: '14 цифр GTIN' })
  @IsString()
  @Length(14, 14)
  gtin: string;

  @ApiProperty({ description: 'Номер заказа в накладной' })
  @IsString()
  gtinId: string;

  @ApiProperty({ description: 'Количество кодов' })
  @IsNumber()
  count: number;

  @ApiProperty({ description: 'Название товара' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Дата производства' })
  @IsString()
  dateManufacture: string;

  @ApiProperty({ description: 'Срок годности' })
  @IsString()
  dateExpiration: string;

  @ApiProperty({ description: 'ID заказа' })
  @IsString()
  orderId: string;

  @ApiProperty({ enum: OrderStatusTypes, default: OrderStatusTypes.ORDERED })
  @IsEnum(OrderStatusTypes)
  @IsOptional()
  status?: OrderStatusTypes;

  @ApiProperty({ description: 'Количество загрузок кодов', default: 0 })
  @IsNumber()
  @IsOptional()
  uploadsCount?: number;

  @ApiProperty({ description: 'Имя файла для скачивания', required: false })
  @IsString()
  @IsOptional()
  fileName?: string;

  @ApiProperty({
    description: 'Типы отчетов',
    enum: ['prod_report', 'invoice_report', 'marking_report'],
    isArray: true,
    default: [],
  })
  @IsArray()
  @IsOptional()
  @IsEnum(['prod_report', 'invoice_report', 'marking_report'], { each: true })
  reports?: ('prod_report' | 'invoice_report' | 'marking_report')[];
}

// export enum OrderStatusTypes {
//   ORDERED = 'заказан',
//   PROCESSING = 'обработка',
//   ERROR = 'ошибка',
//   READY = 'готов',
//   DOWNLOADED = 'загружен',
//   MARKED = 'отмаркирован',
//   SHIPPED = 'отгружен',
// }
