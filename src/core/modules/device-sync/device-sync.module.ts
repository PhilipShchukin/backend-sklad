import { Module } from '@nestjs/common';
import { AdbService } from './adb.service';
import { DeviceSyncController } from './device-sync.controller';
import { DeviceSyncService } from './device-sync.service';
import { ExportService } from './export.service';

@Module({
  controllers: [DeviceSyncController],
  providers: [DeviceSyncService, AdbService, ExportService],
})
export class DeviceSyncModule {}
