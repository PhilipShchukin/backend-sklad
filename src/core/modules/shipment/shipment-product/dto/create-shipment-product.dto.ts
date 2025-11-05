import { IsInt, IsNumber, IsString, Min } from 'class-validator';

export class CreateShipmentProductDto {
  @IsString()
  templateId: string; // ID шаблона продукта

  @IsNumber()
  cost: number;

  @IsNumber()
  tax: number;

  @IsString()
  currency: string;

  @IsInt()
  @Min(1)
  plannedQty: number;
}
