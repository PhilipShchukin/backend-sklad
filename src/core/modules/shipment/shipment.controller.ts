import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';
import { GetReportsForGtinDto } from './dto/gtin.dto';
import { ShipmentService } from './shipment.service';

@Controller('shipment')
export class ShipmentController {
  constructor(private readonly shipmentService: ShipmentService) {}

  @Get('gtin')
  getGtin() {
    return this.shipmentService.getGtin();
  }

  @Post('report')
  getReportsForGtin(@Body() body: GetReportsForGtinDto) {
    return this.shipmentService.getReportsForGtin(body.gtin);
  }

  @Get('report-codes/:gtin')
  async getReportCodes(@Param('gtin') gtin: string) {
    const codes = await this.shipmentService.getCodesForReport(gtin);

    if (!codes.length) {
      throw new NotFoundException('Report not found or no codes');
    }
    return codes;
  }
}
