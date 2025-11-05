import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateShipmentTaskDto } from './dto/shipment-task.dto';
import { ShipmentTaskService } from './shipment-task.service';

@Controller('shipment-task')
export class ShipmentTaskController {
  constructor(private readonly service: ShipmentTaskService) {}

  @Post()
  create(@Body() dto: CreateShipmentTaskDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
