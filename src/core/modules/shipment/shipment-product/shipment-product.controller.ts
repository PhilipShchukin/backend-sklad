import { Controller } from '@nestjs/common';
import { ShipmentProductService } from './shipment-product.service';

@Controller('shipment-product')
export class ShipmentProductController {
  constructor(private readonly shipmentProductService: ShipmentProductService) {}
}
