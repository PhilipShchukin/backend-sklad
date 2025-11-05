import { Module } from '@nestjs/common';
import { ShipmentTaskController } from './shipment-task.controller';
import { ShipmentTaskService } from './shipment-task.service';

@Module({
  controllers: [ShipmentTaskController],
  providers: [ShipmentTaskService],
  exports: [ShipmentTaskService],
})
export class ShipmentTaskModule {}
