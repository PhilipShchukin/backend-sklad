import { PrismaService } from '@/src/core/prisma/prisma.service';
import { Injectable, Logger } from '@nestjs/common';
import { exec } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { AdbService } from './adb.service';

import axios from 'axios';
import {
  BoxData,
  PalletData,
  ReportData,
  ShipmentData,
  SyncResult,
} from './types/sync.types';

@Injectable()
export class DeviceSyncService {
  private readonly logger = new Logger();
  private readonly BACKUP_DIR = path.join(process.cwd(), 'sync_backups');
  private readonly LOGS_DIR = path.join(process.cwd(), 'sync_logs');
  private appPackage = 'com.sklad.app'; // !!! ОБНОВИ ПОД СВОЁ

  constructor(
    private readonly adbService: AdbService,
    private prisma: PrismaService,
  ) {}

  // private basePath = `/storage/emulated/0/Android/data/${this.appPackage}/files`;
  // private basePath = `/storage/emulated/0/Android/data/${this.appPackage}/files`;

  private basePath = `/storage/emulated/0/Documents`;

  // adb push file.json /storage/emulated/0/Documents/warehouse/
  private warehousePath = `${this.basePath}/warehouse`;

  // async pushTask(task: any) {
  //   await this.ensureFolder();

  //   const fileName = `task-${Date.now()}.json`;
  //   const localFile = path.resolve(`./temp-${fileName}`);

  //   writeFileSync(localFile, JSON.stringify(task, null, 2));

  //   return this.execCommand(
  //     `adb push "${localFile}" "${this.warehousePath}/${fileName}"`,
  //   );
  // }

  async pushTask(task: any) {
    await axios.post('http://127.0.0.1:8765/adb/push-task', { task });
    console.log('pushTaskpushTask', { task });

    // await axios.post('http://0.0.0.0:8765/adb/push-task', { task });
    // await axios.post('http://172.16.16.138:8765/adb/push-task', { task });
  }

  async pullResult() {
    const fileName = `result-${Date.now()}.json`;
    const localFile = path.resolve(`./${fileName}`);

    await this.execCommand(
      `adb pull "${this.warehousePath}/result.json" "${localFile}"`,
    );

    return require(localFile);
  }

  // private async ensureFolder() {
  //   // создаём корневую папку приложения (если нет)
  //   await this.execCommand(`adb shell mkdir -p "${this.basePath}"`);

  //   // создаём warehouse (вложенную)
  //   await this.execCommand(`adb shell mkdir -p "${this.warehousePath}"`);
  // }

  private execCommand(cmd: string) {
    return new Promise((resolve, reject) => {
      exec(cmd, (err, stdout, stderr) => {
        if (err) reject(stderr || err.message);
        else resolve(stdout);
      });
    });
  }

  ///// comeback json

  private ensureDirectories() {
    [this.BACKUP_DIR, this.LOGS_DIR].forEach((dir) => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        this.logger.log(`📁 Создана директория: ${dir}`);
      }
    });
  }

  /**
   * ПОЛНАЯ СИНХРОНИЗАЦИЯ
   * 1. Проверяем подключение устройства
   * 2. Получаем список файлов из /storage/emulated/0/Documents/warehouse
   * 3. Читаем каждый файл
   * 4. Сохраняем бэкап локально
   * 5. Обрабатываем данные и обновляем статусы в БД
   */
  async fullSync(): Promise<SyncResult> {
    this.logger.log('🚀 Запуск полной синхронизации...');

    const errors: Array<{ file: string; error: string }> = [];
    const warnings: Array<{ file: string; warning: string }> = [];
    const stats = {
      filesProcessed: 0,
      reportsUpdated: 0,
      palletsUpdated: 0,
      boxesUpdated: 0,
      codesUpdated: 0,
      backupsCreated: 0,
    };

    try {
      // 1. ПРОВЕРКА ПОДКЛЮЧЕНИЯ УСТРОЙСТВА
      this.logger.log('🔌 Проверка подключения устройства...');
      const isConnected = await this.adbService.checkConnection();

      if (!isConnected) {
        throw new Error(
          'Устройство не подключено. Подключите телефон по USB и включите отладку.',
        );
      }

      this.logger.log('✅ Устройство подключено');

      // 2. ПОЛУЧЕНИЕ СПИСКА ФАЙЛОВ
      this.logger.log('📁 Получение списка файлов...');
      const files = await this.adbService.getFileList();

      if (files.length === 0) {
        throw new Error('В папке warehouse нет JSON файлов для синхронизации.');
      }

      this.logger.log(`📊 Найдено файлов: ${files.length}`);

      // 3. ОБРАБОТКА КАЖДОГО ФАЙЛА
      for (const filename of files) {
        try {
          this.logger.log(`🔄 Обработка файла: ${filename}`);

          const result = await this.processFile(filename);

          // Обновляем статистику
          stats.filesProcessed++;
          stats.backupsCreated += result.backupCreated ? 1 : 0;
          stats.reportsUpdated += result.reportsUpdated;
          stats.palletsUpdated += result.palletsUpdated;
          stats.boxesUpdated += result.boxesUpdated;
          stats.codesUpdated += result.codesUpdated;

          this.logger.log(`✅ Файл обработан: ${filename}`);
        } catch (fileError) {
          const errorMsg =
            fileError instanceof Error
              ? fileError.message
              : 'Неизвестная ошибка';
          errors.push({ file: filename, error: errorMsg });
          this.logger.error(`❌ Ошибка обработки файла ${filename}:`, errorMsg);
        }
      }

      // 4. СОХРАНЕНИЕ ЛОГА СИНХРОНИЗАЦИИ
      await this.saveSyncLog(stats, errors, warnings);

      // 5. ФОРМИРОВАНИЕ РЕЗУЛЬТАТА
      const success = errors.length === 0;
      const message = this.generateResultMessage(stats, errors.length);

      return {
        success,
        message,
        stats,
        errors,
        warnings,
      };
    } catch (mainError) {
      const errorMsg =
        mainError instanceof Error ? mainError.message : 'Неизвестная ошибка';
      this.logger.error('❌ Критическая ошибка синхронизации:', errorMsg);

      errors.push({ file: 'system', error: errorMsg });

      return {
        success: false,
        message: `❌ Синхронизация прервана: ${errorMsg}`,
        stats,
        errors,
        warnings,
      };
    }
  }

  /**
   * ОБРАБОТКА ОДНОГО ФАЙЛА
   */
  private async processFile(filename: string): Promise<{
    backupCreated: boolean;
    reportsUpdated: number;
    palletsUpdated: number;
    boxesUpdated: number;
    codesUpdated: number;
  }> {
    let backupCreated = false;
    let reportsUpdated = 0;
    let palletsUpdated = 0;
    let boxesUpdated = 0;
    let codesUpdated = 0;

    // 1. ЧТЕНИЕ ФАЙЛА С УСТРОЙСТВА
    this.logger.log(`📖 Чтение файла: ${filename}`);
    const jsonString = await this.adbService.readFile(filename);

    // 2. ПАРСИНГ JSON
    const shipment: ShipmentData = JSON.parse(jsonString);

    // Добавляем имя файла если его нет
    if (!shipment.filename) {
      shipment.filename = filename;
    }

    // 3. СОХРАНЕНИЕ БЭКАПА ЛОКАЛЬНО
    const backupPath = await this.saveBackup(filename, jsonString);
    backupCreated = !!backupPath;

    // 4. ОБРАБОТКА КАЖДОГО ОТЧЕТА В ФАЙЛЕ
    for (const reportData of shipment.selectedReports || []) {
      try {
        const reportResult = await this.processReport(reportData);

        reportsUpdated += reportResult.reportUpdated ? 1 : 0;
        palletsUpdated += reportResult.palletsUpdated;
        boxesUpdated += reportResult.boxesUpdated;
        codesUpdated += reportResult.codesUpdated;
      } catch (reportError) {
        this.logger.error(
          `❌ Ошибка обработки отчета ${reportData.id}:`,
          reportError,
        );
        throw new Error(`Отчет ${reportData.id}: ${reportError.message}`);
      }
    }

    return {
      backupCreated,
      reportsUpdated,
      palletsUpdated,
      boxesUpdated,
      codesUpdated,
    };
  }

  /**
   * ОБРАБОТКА ОДНОГО ОТЧЕТА
   */
  private async processReport(reportData: ReportData): Promise<{
    reportUpdated: boolean;
    palletsUpdated: number;
    boxesUpdated: number;
    codesUpdated: number;
  }> {
    let palletsUpdated = 0;
    let boxesUpdated = 0;
    let codesUpdated = 0;
    let reportUpdated = false;

    this.logger.log(
      `📋 Обработка отчета: ${reportData.name} (${reportData.id})`,
    );

    // 1. ПОИСК ОТЧЕТА В БАЗЕ
    const report = await this.prisma.reports.findUnique({
      where: { id: reportData.id },
      include: {
        pallets: {
          include: {
            boxes: {
              include: {
                codes: true,
              },
            },
          },
        },
      },
    });

    if (!report) {
      this.logger.warn(`⚠️  Отчет не найден в базе: ${reportData.id}`);
      throw new Error(`Отчет ${reportData.id} не найден в базе данных`);
    }

    // 2. ОБРАБОТКА КАЖДОЙ ПАЛЛЕТЫ
    for (const palletData of reportData.codes.pallets || []) {
      try {
        const palletResult = await this.processPallet(palletData, report.id);

        if (palletResult.palletUpdated) palletsUpdated++;
        boxesUpdated += palletResult.boxesUpdated;
        codesUpdated += palletResult.codesUpdated;
      } catch (palletError) {
        this.logger.error(
          `❌ Ошибка обработки паллеты ${palletData.name}:`,
          palletError,
        );
        throw new Error(`Паллета ${palletData.name}: ${palletError.message}`);
      }
    }

    // 3. ПРОВЕРКА: ВСЕ ЛИ ПАЛЛЕТЫ В ОТЧЕТЕ SHIPPED?
    const allPalletsShipped = await this.checkAllPalletsShipped(report.id);

    // 4. ОБНОВЛЕНИЕ СТАТУСА ОТЧЕТА
    if (allPalletsShipped && report.status !== 'SHIPPED') {
      await this.prisma.reports.update({
        where: { id: reportData.id },
        data: { status: 'SHIPPED' },
      });
      reportUpdated = true;
      this.logger.log(`📄 Отчет ${reportData.id} обновлен → SHIPPED`);
    }

    return {
      reportUpdated,
      palletsUpdated,
      boxesUpdated,
      codesUpdated,
    };
  }

  /**
   * ОБРАБОТКА ОДНОЙ ПАЛЛЕТЫ
   */
  private async processPallet(
    palletData: PalletData,
    reportId: string,
  ): Promise<{
    palletUpdated: boolean;
    boxesUpdated: number;
    codesUpdated: number;
  }> {
    let boxesUpdated = 0;
    let codesUpdated = 0;
    let palletUpdated = false;

    // 1. ПОИСК ПАЛЛЕТЫ В БАЗЕ
    const pallet = await this.prisma.pallet.findFirst({
      where: {
        reportId,
        palletLabel: palletData.name,
      },
      include: {
        boxes: {
          include: {
            codes: true,
          },
        },
      },
    });

    if (!pallet) {
      throw new Error(
        `Паллета ${palletData.name} не найдена в отчете ${reportId}`,
      );
    }

    // 2. ОБРАБОТКА КАЖДОЙ КОРОБКИ В ПАЛЛЕТЕ
    let allBoxesShipped = true;

    for (const boxData of palletData.boxes || []) {
      try {
        const boxResult = await this.processBox(boxData, pallet.id);

        if (boxResult.boxUpdated) boxesUpdated++;
        codesUpdated += boxResult.codesUpdated;

        if (!boxResult.boxUpdated) {
          allBoxesShipped = false;
        }
      } catch (boxError) {
        this.logger.error(
          `❌ Ошибка обработки коробки ${boxData.boxLabel}:`,
          boxError,
        );
        throw new Error(`Коробка ${boxData.boxLabel}: ${boxError.message}`);
      }
    }

    // 3. ОБНОВЛЕНИЕ СТАТУСА ПАЛЛЕТЫ
    if (allBoxesShipped && pallet.status !== 'SHIPPED') {
      await this.prisma.pallet.update({
        where: { id: pallet.id },
        data: { status: 'SHIPPED' },
      });
      palletUpdated = true;
      this.logger.log(`📦 Паллета ${palletData.name} обновлена → SHIPPED`);
    }

    return {
      palletUpdated,
      boxesUpdated,
      codesUpdated,
    };
  }

  /**
   * ОБРАБОТКА ОДНОЙ КОРОБКИ
   */
  private async processBox(
    boxData: BoxData,
    palletId: string,
  ): Promise<{
    boxUpdated: boolean;
    codesUpdated: number;
  }> {
    // Если коробка не отсканирована - пропускаем
    if (!boxData.isScanned) {
      return { boxUpdated: false, codesUpdated: 0 };
    }

    // 1. ПОИСК КОРОБКИ В БАЗЕ
    const box = await this.prisma.box.findFirst({
      where: {
        palletId,
        boxLabel: boxData.boxLabel,
      },
      include: {
        codes: true,
      },
    });

    if (!box) {
      throw new Error(
        `Коробка ${boxData.boxLabel} не найдена в паллете ${palletId}`,
      );
    }

    // 2. ПРОВЕРКА КОЛИЧЕСТВА КОДОВ
    if (box.codes.length === 0) {
      throw new Error(`В коробке ${boxData.boxLabel} нет кодов`);
    }

    if (box.codes.length < boxData.count) {
      throw new Error(
        `В коробке ${boxData.boxLabel} только ${box.codes.length} кодов, а должно быть ${boxData.count}`,
      );
    }

    // 3. ОБНОВЛЕНИЕ ВСЕХ КОДОВ В КОРОБКЕ
    const codeIds = box.codes.map((code) => code.id);

    await this.prisma.codes.updateMany({
      where: {
        id: { in: codeIds },
      },
      data: {
        status: 'SHIPPED',
      },
    });

    const codesUpdated = codeIds.length;
    this.logger.log(
      `🏷️  Обновлено ${codesUpdated} кодов в коробке ${boxData.boxLabel}`,
    );

    // 4. ОБНОВЛЕНИЕ СТАТУСА КОРОБКИ
    let boxUpdated = false;

    if (box.status !== 'SHIPPED') {
      await this.prisma.box.update({
        where: { id: box.id },
        data: { status: 'SHIPPED' },
      });
      boxUpdated = true;
      this.logger.log(`📦 Коробка ${boxData.boxLabel} обновлена → SHIPPED`);
    }

    return {
      boxUpdated,
      codesUpdated,
    };
  }

  /**
   * ПРОВЕРКА: ВСЕ ЛИ ПАЛЛЕТЫ В ОТЧЕТЕ SHIPPED?
   */
  private async checkAllPalletsShipped(reportId: string): Promise<boolean> {
    const pallets = await this.prisma.pallet.findMany({
      where: { reportId },
    });

    if (pallets.length === 0) {
      return false;
    }

    return pallets.every((pallet) => pallet.status === 'SHIPPED');
  }

  /**
   * СОХРАНЕНИЕ БЭКАПА ФАЙЛА ЛОКАЛЬНО
   */
  private async saveBackup(
    filename: string,
    jsonString: string,
  ): Promise<string> {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupFilename = `${timestamp}_${filename}`;
      const backupPath = path.join(this.BACKUP_DIR, backupFilename);

      fs.writeFileSync(backupPath, jsonString);

      this.logger.log(`💾 Бэкап сохранен: ${backupPath}`);
      return backupPath;
    } catch (error) {
      this.logger.warn(
        `⚠️  Не удалось сохранить бэкап файла ${filename}:`,
        error.message,
      );
      return '';
    }
  }

  /**
   * СОХРАНЕНИЕ ЛОГА СИНХРОНИЗАЦИИ
   */
  private async saveSyncLog(
    stats: any,
    errors: Array<{ file: string; error: string }>,
    warnings: Array<{ file: string; warning: string }>,
  ): Promise<void> {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const logFilename = `sync_log_${timestamp}.json`;
      const logPath = path.join(this.LOGS_DIR, logFilename);

      const logData = {
        timestamp: new Date().toISOString(),
        stats,
        errors,
        warnings,
        summary: {
          totalFiles: stats.filesProcessed,
          totalErrors: errors.length,
          totalWarnings: warnings.length,
          successRate:
            errors.length === 0
              ? '100%'
              : `${Math.round(((stats.filesProcessed - errors.length) / stats.filesProcessed) * 100)}%`,
        },
      };

      fs.writeFileSync(logPath, JSON.stringify(logData, null, 2));

      this.logger.log(`📝 Лог синхронизации сохранен: ${logPath}`);
    } catch (error) {
      this.logger.warn(`⚠️  Не удалось сохранить лог:`, error.message);
    }
  }

  /**
   * ГЕНЕРАЦИЯ СООБЩЕНИЯ О РЕЗУЛЬТАТАХ
   */
  private generateResultMessage(stats: any, errorCount: number): string {
    if (errorCount === 0) {
      return `✅ Синхронизация успешно завершена. Обработано ${stats.filesProcessed} файлов.`;
    }

    return `⚠️  Синхронизация завершена с ${errorCount} ошибками. Обработано ${stats.filesProcessed} файлов.`;
  }

  /**
   * ПРОВЕРКА СТАТУСА УСТРОЙСТВА
   */
  async checkDeviceStatus(): Promise<{
    connected: boolean;
    message: string;
    filesCount: number;
    sampleFiles: string[];
    lastCheck: string;
    deviceInfo?: {
      model?: string;
      androidVersion?: string;
      storage?: {
        total: string;
        used: string;
        free: string;
      };
    };
  }> {
    try {
      this.logger.log('🔍 Проверка статуса устройства...');

      const isConnected = await this.adbService.checkConnection();

      if (!isConnected) {
        return {
          connected: false,
          message: '📱 Устройство не подключено. Подключите телефон по USB.',
          filesCount: 0,
          sampleFiles: [],
          lastCheck: new Date().toISOString(),
        };
      }

      // Получаем дополнительную информацию об устройстве
      let deviceInfo = {};
      try {
        const [info, storage] = await Promise.all([
          this.adbService.getDeviceInfo(),
          this.adbService.checkStorage(),
        ]);

        deviceInfo = {
          model: info.model,
          androidVersion: info.androidVersion,
          storage,
        };
      } catch (infoError) {
        this.logger.warn(
          'Не удалось получить информацию об устройстве:',
          infoError.message,
        );
      }

      // Получаем список файлов
      const files = await this.adbService.getFileList();

      return {
        connected: true,
        message: '✅ Устройство подключено и готово к синхронизации',
        filesCount: files.length,
        sampleFiles: files.slice(0, 5), // Первые 5 файлов для примера
        lastCheck: new Date().toISOString(),
        deviceInfo,
      };
    } catch (error) {
      this.logger.error('❌ Ошибка проверки статуса:', error.message);

      return {
        connected: false,
        message: `❌ Ошибка: ${error.message}`,
        filesCount: 0,
        sampleFiles: [],
        lastCheck: new Date().toISOString(),
      };
    }
  }

  /**
   * ПОЛУЧЕНИЕ СТАТИСТИКИ БАЗЫ ДАННЫХ
   */
  async getDatabaseStats(): Promise<{
    success: boolean;
    message: string;
    stats?: {
      reports: number;
      pallets: number;
      boxes: number;
      codes: number;
      shippedReports: number;
      shippedPallets: number;
      shippedBoxes: number;
      shippedCodes: number;
    };
  }> {
    try {
      this.logger.log('📊 Получение статистики базы данных...');

      const [
        totalReports,
        totalPallets,
        totalBoxes,
        totalCodes,
        shippedReports,
        shippedPallets,
        shippedBoxes,
        shippedCodes,
      ] = await Promise.all([
        this.prisma.reports.count(),
        this.prisma.pallet.count(),
        this.prisma.box.count(),
        this.prisma.codes.count(),
        this.prisma.reports.count({ where: { status: 'SHIPPED' } }),
        this.prisma.pallet.count({ where: { status: 'SHIPPED' } }),
        this.prisma.box.count({ where: { status: 'SHIPPED' } }),
        this.prisma.codes.count({ where: { status: 'SHIPPED' } }),
      ]);

      const stats = {
        reports: totalReports,
        pallets: totalPallets,
        boxes: totalBoxes,
        codes: totalCodes,
        shippedReports,
        shippedPallets,
        shippedBoxes,
        shippedCodes,
      };

      return {
        success: true,
        message: '✅ Статистика базы данных получена',
        stats,
      };
    } catch (error) {
      this.logger.error('❌ Ошибка получения статистики:', error.message);

      return {
        success: false,
        message: `❌ Ошибка получения статистики: ${error.message}`,
      };
    }
  }

  /**
   * ОЧИСТКА СТАРЫХ БЭКАПОВ И ЛОГОВ
   */
  async cleanupOldFiles(daysToKeep: number = 30): Promise<{
    success: boolean;
    message: string;
    deletedBackups: number;
    deletedLogs: number;
  }> {
    try {
      this.logger.log(`🧹 Очистка файлов старше ${daysToKeep} дней...`);

      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

      let deletedBackups = 0;
      let deletedLogs = 0;

      // Очистка бэкапов
      if (fs.existsSync(this.BACKUP_DIR)) {
        const backupFiles = fs.readdirSync(this.BACKUP_DIR);

        for (const file of backupFiles) {
          const filePath = path.join(this.BACKUP_DIR, file);
          const stats = fs.statSync(filePath);

          if (stats.mtime < cutoffDate) {
            fs.unlinkSync(filePath);
            deletedBackups++;
          }
        }
      }

      // Очистка логов
      if (fs.existsSync(this.LOGS_DIR)) {
        const logFiles = fs.readdirSync(this.LOGS_DIR);

        for (const file of logFiles) {
          const filePath = path.join(this.LOGS_DIR, file);
          const stats = fs.statSync(filePath);

          if (stats.mtime < cutoffDate) {
            fs.unlinkSync(filePath);
            deletedLogs++;
          }
        }
      }

      const message =
        deletedBackups + deletedLogs > 0
          ? `✅ Удалено ${deletedBackups} бэкапов и ${deletedLogs} логов`
          : 'ℹ️  Старые файлы не найдены';

      return {
        success: true,
        message,
        deletedBackups,
        deletedLogs,
      };
    } catch (error) {
      this.logger.error('❌ Ошибка очистки файлов:', error.message);

      return {
        success: false,
        message: `❌ Ошибка очистки: ${error.message}`,
        deletedBackups: 0,
        deletedLogs: 0,
      };
    }
  }

  /**
   * ЗАКРЫТИЕ СОЕДИНЕНИЯ С БАЗОЙ
   */
  async onApplicationShutdown() {
    try {
      await this.prisma.$disconnect();
      this.logger.log('🔌 Соединение с базой данных закрыто');
    } catch (error) {
      this.logger.error('❌ Ошибка при закрытии соединения:', error.message);
    }
  }

  async readShipmentFile(filename: string): Promise<any> {
    this.logger.log(`📥 Чтение JSON с устройства: ${filename}`);

    // используем уже существующий метод ADB
    const jsonString = await this.adbService.readFile(filename);

    // парсим JSON
    const shipment = JSON.parse(jsonString);

    // если не было имени файла, добавляем
    if (!shipment.filename) {
      shipment.filename = filename;
    }

    return shipment;
  }
}
