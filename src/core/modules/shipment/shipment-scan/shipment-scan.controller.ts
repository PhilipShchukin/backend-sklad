import { Controller } from '@nestjs/common';
import { ShipmentScanService } from './shipment-scan.service';

@Controller('shipment-scan')
export class ShipmentScanController {
  constructor(private readonly shipmentScanService: ShipmentScanService) {}
}
