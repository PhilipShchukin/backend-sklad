import { Module } from '@nestjs/common';
import { ShipmentProductService } from './shipment-product.service';
import { ShipmentProductController } from './shipment-product.controller';

@Module({
  controllers: [ShipmentProductController],
  providers: [ShipmentProductService],
})
export class ShipmentProductModule {}
