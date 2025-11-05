import { Module } from '@nestjs/common';
import { ShipmentScanService } from './shipment-scan.service';
import { ShipmentScanController } from './shipment-scan.controller';

@Module({
  controllers: [ShipmentScanController],
  providers: [ShipmentScanService],
})
export class ShipmentScanModule {}
