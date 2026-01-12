import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';
import { ShipmentService } from './shipment.service';

@Controller('shipment')
export class ShipmentController {
  constructor(private readonly shipmentService: ShipmentService) {}

  @Get('agents')
  getAgents() {
    console.log('agents');
    return this.shipmentService.getAgents();
  }

  @Post('report')
  getReportsForAgent(@Body() body: { agent: string }) {
    return this.shipmentService.getReportsForAgent(body.agent);
  }

  @Get('report-codes/:id')
  async getReportCodes(@Param('id') id: string) {
    const codes = await this.shipmentService.getCodesForReport(id);
    if (!codes) {
      throw new NotFoundException('Report not found or no codes');
    }
    // возвращаем массив объектов { code, boxLabel, palletLabel }
    return codes.map((c) => ({
      code: c.code,
      boxLabel: c.boxLabel,
      palletLabel: c.palletLabel,
    }));
  }
  // @Get()
  // async getUniqueProducts() {
  //   return this.shipmentService.getUniqueProducts();
  // }

  // // @Get('stock')
  // // async getStock(@Body() body: { gtin: string }) {
  // //   return this.shipmentService.getStockByGtin(body.gtin);
  // // }

  // @Post('stock')
  // async getStock(@Body('gtin') gtin: string) {
  //   return this.shipmentService.getStockByGtin(gtin);
  // }
}
