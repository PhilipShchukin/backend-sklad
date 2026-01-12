import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

// const execAsync = promisify(exec);

@Injectable()
export class AdbService {
  private readonly logger = new Logger(AdbService.name);
  private readonly baseUrl = 'http://127.0.0.1:8765';
  // private readonly baseUrl = 'http://172.16.16.138:8765';
  private readonly WAREHOUSE_PATH = '/storage/emulated/0/Documents/warehouse';

  /**
   * Проверка подключения ADB устройства
   */
  async checkConnection(): Promise<boolean> {
    try {
      const { data } = await axios.get(`${this.baseUrl}/adb/check`);

      if (!data.found) {
        this.logger.warn('⚠️  Устройство не найдено или не в режиме device');
        return false;
      }

      this.logger.log(`📱 Найдено устройство: ${data.deviceId}`);
      return true;
    } catch (error) {
      this.logger.error('❌ Ошибка проверки ADB:', error.message);
      return false;
    }
  }

  /**
   * Получение списка файлов JSON с устройства
   */
  async getFileList(): Promise<string[]> {
    try {
      this.logger.log(`📁 Получаем список файлов из: ${this.WAREHOUSE_PATH}`);

      const { data } = await axios.get<{
        ok: boolean;
        body: { files: string[] };
      }>(`${this.baseUrl}/adb/files`);

      if (!data.ok) {
        throw new Error('Не удалось получить список файлов');
      }

      const files = data.body.files;

      this.logger.log(`📊 Найдено файлов: ${files.length}`);

      if (files.length === 0) {
        this.logger.warn('⚠️  JSON файлы не найдены');
      } else {
        this.logger.log(`📋 Все файлы: ${files.join(', ')}`);
      }

      return files;
    } catch (error) {
      this.logger.error('❌ Ошибка получения списка файлов:', error.message);
      throw new Error(`Не удалось получить список файлов: ${error.message}`);
    }
  }

  /**
   * Проверка существования папки и файлов
   */
  async checkWarehouseFolder(): Promise<{
    exists: boolean;
    fileCount: number;
    sampleFiles: string[];
    error?: string;
  }> {
    try {
      const { data } = await axios.get<{
        ok: boolean;
        body: {
          exists: boolean;
          file_count: number;
          sample_files: string[];
          error?: string;
        };
      }>(`${this.baseUrl}/adb/folder-check`);

      return {
        exists: data.body.exists,
        fileCount: data.body.file_count,
        sampleFiles: data.body.sample_files,
        error: data.body.error,
      };
    } catch (error) {
      return {
        exists: false,
        fileCount: 0,
        sampleFiles: [],
        error: error.message,
      };
    }
  }

  /**
   * Получение информации о файле
   */
  async getFileInfo(filename: string): Promise<{
    exists: boolean;
    size: number;
    modified: string;
  }> {
    try {
      const { data } = await axios.get<{
        ok: boolean;
        body: {
          exists: boolean;
          size: number;
          modified: string;
        };
      }>(`${this.baseUrl}/adb/file-info/${filename}`);

      return {
        exists: data.body.exists,
        size: data.body.size,
        modified: data.body.modified,
      };
    } catch (error) {
      return {
        exists: false,
        size: 0,
        modified: '',
      };
    }
  }

  /**
   * Чтение файла с устройства
   */
  async readFile(filename: string): Promise<string> {
    try {
      this.logger.log(`📖 Читаем файл: ${filename}`);

      const { data } = await axios.get<{ ok: boolean; body: string }>(
        `${this.baseUrl}/adb/read/${filename}`,
      );

      if (!data.ok) {
        throw new Error(data.body);
      }

      // Проверяем что файл не пустой
      if (!data.body || data.body.trim().length === 0) {
        throw new Error(`Файл ${filename} пустой или недоступен`);
      }

      this.logger.log(`✅ Файл прочитан, размер: ${data.body.length} байт`);
      return data.body;
    } catch (error) {
      this.logger.error(`❌ Ошибка чтения файла ${filename}:`, error.message);

      if (error.message.includes('No such file or directory')) {
        throw new Error(`Файл ${filename} не найден на устройстве`);
      }

      if (error.message.includes('Permission denied')) {
        throw new Error(`Нет доступа к файлу ${filename}`);
      }

      throw new Error(
        `Не удалось прочитать файл ${filename}: ${error.message}`,
      );
    }
  }

  /**
   * Копирование файла с устройства на компьютер
   */
  async backupFile(filename: string, localPath: string): Promise<string> {
    try {
      this.logger.log(`💾 Копируем ${filename} на компьютер...`);

      const { data } = await axios.post<{
        ok: boolean;
        body: { local_path: string };
      }>(`${this.baseUrl}/adb/backup/${filename}`, { local_path: localPath });

      if (!data.ok) {
        throw new Error(data.body.local_path);
      }

      this.logger.log(`✅ Файл скопирован: ${data.body.local_path}`);
      return data.body.local_path;
    } catch (error) {
      this.logger.error(`❌ Ошибка копирования ${filename}:`, error.message);
      throw new Error(`Не удалось скопировать файл: ${error.message}`);
    }
  }

  /**
   * Удаление файла с устройства после синхронизации
   */
  async deleteFile(filename: string): Promise<boolean> {
    try {
      this.logger.log(`🗑️  Удаляем файл с устройства: ${filename}`);

      const { data } = await axios.delete<{
        ok: boolean;
        body: { success: boolean; message?: string };
      }>(`${this.baseUrl}/adb/delete/${filename}`);

      if (!data.ok || !data.body.success) {
        throw new Error(data.body.message || 'Не удалось удалить файл');
      }

      this.logger.log(`✅ Файл удален: ${filename}`);
      return true;
    } catch (error) {
      this.logger.warn(
        `⚠️  Не удалось удалить файл ${filename}:`,
        error.message,
      );
      return false;
    }
  }

  /**
   * Проверка версии ADB
   */
  async getAdbVersion(): Promise<string> {
    try {
      const { data } = await axios.get<{ ok: boolean; body: string }>(
        `${this.baseUrl}/adb/version`,
      );

      this.logger.log(`ℹ️  ADB версия: ${data.body}`);
      return data.body;
    } catch (error) {
      this.logger.error('❌ Не удалось получить версию ADB:', error.message);
      return 'ADB не доступен';
    }
  }

  /**
   * Получение информации об устройстве
   */
  async getDeviceInfo(): Promise<{
    model?: string;
    androidVersion?: string;
    serial?: string;
  }> {
    try {
      const { data } = await axios.get<{
        ok: boolean;
        body: {
          model?: string;
          android_version?: string;
          serial?: string;
        };
      }>(`${this.baseUrl}/adb/device-info`);

      return {
        model: data.body.model,
        androidVersion: data.body.android_version,
        serial: data.body.serial,
      };
    } catch (error) {
      this.logger.warn(
        'Не удалось получить информацию об устройстве:',
        error.message,
      );
      return {};
    }
  }

  /**
   * Проверка свободного места на устройстве
   */
  async checkStorage(): Promise<{
    total: string;
    used: string;
    free: string;
  }> {
    try {
      const { data } = await axios.get<{
        ok: boolean;
        body: {
          total: string;
          used: string;
          free: string;
        };
      }>(`${this.baseUrl}/adb/storage`);

      return {
        total: data.body.total,
        used: data.body.used,
        free: data.body.free,
      };
    } catch (error) {
      this.logger.warn('Не удалось проверить хранилище:', error.message);
      return { total: '0', used: '0', free: '0' };
    }
  }

  /**
   * Альтернативный метод получения списка файлов
   * (оставляем для совместимости, но теперь использует Rust бэкенд)
   */
  private async getFileListAlternative(): Promise<string[]> {
    return this.getFileList(); // Просто используем основной метод
  }

  // Вспомогательный метод для форматирования байтов
  private formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}
