import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
} from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { DeviceSyncService } from './device-sync.service';

import { ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { ExportService } from './export.service';

@Controller('device-sync')
export class DeviceSyncController {
  constructor(
    private readonly deviceSyncService: DeviceSyncService,
    private readonly exportService: ExportService,
  ) {}

  @Get('health')
  getHealth() {
    return { ok: true, source: 'NestJS backend' };
  }

  @Post('send')
  async sendToDevice(@Body() task: any) {
    await this.deviceSyncService.pushTask(task);
    return { status: 'sent' };
  }

  @Get('receive')
  async getResults() {
    const data = await this.deviceSyncService.pullResult();
    return { status: 'received', data };
  }

  ////// new
  @Get('status')
  @ApiOperation({ summary: 'Проверить статус подключения устройства' })
  @ApiResponse({
    status: 200,
    description: 'Статус устройства',
    schema: {
      example: {
        connected: true,
        message: '✅ Устройство подключено',
        filesCount: 5,
        sampleFiles: ['task-1.json', 'task-2.json'],
        lastCheck: '2025-11-28T15:30:00.000Z',
        deviceInfo: {
          model: 'Pixel 6',
          androidVersion: '14',
          storage: {
            total: '128 GB',
            used: '64 GB',
            free: '64 GB',
          },
        },
      },
    },
  })
  async checkStatus() {
    return await this.deviceSyncService.checkDeviceStatus();
  }

  @Post('start')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Запустить полную синхронизацию' })
  @ApiResponse({
    status: 200,
    description: 'Результат синхронизации',
    schema: {
      example: {
        success: true,
        message: '✅ Синхронизация успешно завершена',
        stats: {
          filesProcessed: 3,
          reportsUpdated: 2,
          palletsUpdated: 4,
          boxesUpdated: 10,
          codesUpdated: 50,
          backupsCreated: 3,
        },
        errors: [],
        warnings: [],
      },
    },
  })
  async startSync() {
    return await this.deviceSyncService.fullSync();
  }

  @Get('stats')
  @ApiOperation({ summary: 'Получить статистику базы данных' })
  @ApiResponse({
    status: 200,
    description: 'Статистика базы данных',
    schema: {
      example: {
        success: true,
        message: '✅ Статистика получена',
        stats: {
          reports: 100,
          pallets: 250,
          boxes: 1000,
          codes: 5000,
          shippedReports: 45,
          shippedPallets: 120,
          shippedBoxes: 450,
          shippedCodes: 2250,
        },
      },
    },
  })
  async getStats() {
    return await this.deviceSyncService.getDatabaseStats();
  }

  @Post('cleanup')
  @ApiOperation({ summary: 'Очистить старые бэкапы и логи' })
  @ApiQuery({
    name: 'days',
    required: false,
    description: 'Количество дней для хранения файлов',
    example: 30,
  })
  @ApiResponse({
    status: 200,
    description: 'Результат очистки',
    schema: {
      example: {
        success: true,
        message: '✅ Удалено 5 бэкапов и 3 лога',
        deletedBackups: 5,
        deletedLogs: 3,
      },
    },
  })
  async cleanup(@Query('days') days: string = '30') {
    const daysToKeep = parseInt(days) || 30;
    return await this.deviceSyncService.cleanupOldFiles(daysToKeep);
  }

  @Get('health')
  @ApiOperation({ summary: 'Проверка здоровья системы' })
  @ApiResponse({
    status: 200,
    description: 'Статус системы',
    schema: {
      example: {
        status: 'healthy',
        timestamp: '2025-11-28T15:30:00.000Z',
        database: 'connected',
        adb: 'available',
        storage: {
          backups: '2.3 GB',
          logs: '150 MB',
          freeSpace: '45.6 GB',
        },
      },
    },
  })
  async healthCheck() {
    try {
      // Проверка базы данных
      const dbCheck = await this.deviceSyncService.getDatabaseStats();

      // Проверка ADB
      const adbConnected = await (this.deviceSyncService as any)[
        'adbService'
      ].checkConnection();

      // Используем приватные поля через any или лучше вынести в сервис
      const backupDir = (this.deviceSyncService as any).BACKUP_DIR;
      const logsDir = (this.deviceSyncService as any).LOGS_DIR;

      const backupsSize = this.getDirectorySize(backupDir);
      const logsSize = this.getDirectorySize(logsDir);

      return {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        database: dbCheck.success ? 'connected' : 'error',
        adb: adbConnected ? 'available' : 'unavailable',
        storage: {
          backups: this.formatBytes(backupsSize),
          logs: this.formatBytes(logsSize),
          freeSpace: this.getFreeDiskSpace(),
        },
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: error.message,
      };
    }
  }

  private getDirectorySize(dir: string): number {
    try {
      if (!fs.existsSync(dir)) return 0;

      let totalSize = 0;
      const files = fs.readdirSync(dir);

      for (const file of files) {
        const filePath = path.join(dir, file);
        const stats = fs.statSync(filePath);

        if (stats.isFile()) {
          totalSize += stats.size;
        }
      }

      return totalSize;
    } catch {
      return 0;
    }
  }

  private formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  private getFreeDiskSpace(): string {
    try {
      // Лучше использовать os модуль вместо check-disk-space
      const os = require('os');
      const freeBytes = os.freemem();
      return this.formatBytes(freeBytes);
    } catch {
      return 'unknown';
    }
  }

  // В SyncController добавьте
  @Get('test-db')
  @ApiOperation({ summary: 'Получить статистику базы данных' })
  @ApiResponse({
    status: 200,
    description: 'Статистика базы данных',
    schema: {
      example: {
        success: true,
        message: '✅ Статистика получена',
        stats: {
          reports: 100,
          pallets: 250,
          boxes: 1000,
          codes: 5000,
          shippedReports: 45,
          shippedPallets: 120,
          shippedBoxes: 450,
          shippedCodes: 2250,
        },
      },
    },
  })
  async getDbStats(): Promise<any> {
    return await this.deviceSyncService.getDatabaseStats();
  }

  @Post('xml')
  async generateXml(@Body() body: any) {
    if (body.filename) {
      return await this.exportService.exportXmlFromDeviceFile(body.filename);
    }

    throw new BadRequestException(
      'Нужно передать либо shipment, либо filename',
    );
  }

  @Post('csv')
  async generateCsv(@Body() body: any) {
    if (body.filename) {
      return await this.exportService.exportCsvFromDeviceFile(body.filename);
    }

    throw new BadRequestException(
      'Нужно передать либо shipment, либо filename',
    );
  }

  @Post('txt')
  async generateTxt(@Body() body: any) {
    if (body.filename) {
      return await this.exportService.exportTxtFromDeviceFile(body.filename);
    }

    throw new BadRequestException(
      'Нужно передать либо shipment, либо filename',
    );
  }

  @Post('xlsx')
  async generateXlsx(@Body() body: any) {
    if (body.filename) {
      return await this.exportService.exportXlsxFromDeviceFile(body.filename);
    }

    throw new BadRequestException(
      'Нужно передать либо shipment, либо filename',
    );
  }
}
