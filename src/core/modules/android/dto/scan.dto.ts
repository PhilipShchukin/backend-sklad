import { IsEnum, IsString } from 'class-validator';

export enum ScanTarget {
  BOX = 'BOX',
  PALLET = 'PALLET',
}

export enum ScanAction {
  SCAN = 'SCAN',
  UNSCAN = 'UNSCAN',
}

export class ScanDto {
  @IsString()
  code: string;

  @IsEnum(ScanTarget)
  target: ScanTarget;
}

export class UnscanDto {
  @IsString()
  code: string;

  @IsEnum(['BOX', 'PALLET'])
  target: ScanTarget;
}
