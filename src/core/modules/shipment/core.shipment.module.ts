import { Module } from '@nestjs/common';
import { ShipmentProductModule } from './shipment-product/shipment-product.module';
import { ShipmentScanModule } from './shipment-scan/shipment-scan.module';
import { ShipmentTaskModule } from './shipment-task/shipment-task.module';

@Module({
  imports: [ShipmentProductModule, ShipmentScanModule, ShipmentTaskModule],
})
export class CoreShipmentModule {}
