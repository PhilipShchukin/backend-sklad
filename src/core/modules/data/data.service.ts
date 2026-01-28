import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth/auth.service';

import axios from 'axios';
import * as fs from 'fs';
import * as path from 'path';

// const REPORTS_DIR = 'C:/ПО/reports/records_json_files';
const REPORTS_DIR = 'D:/records-dev';

@Injectable()
export class DataService {
  private logger = new Logger(DataService.name);

  constructor(
    private configService: ConfigService,
    private authService: AuthService,
  ) {}

  async getAgentsList(): Promise<any> {
    try {
      const config = await this.authService.getAuthConfigAsync();

      // const dataUrl = this.configService.get<string>('DATA_URL');
      const requestData = {
        // Ваши параметры согласно документации API
        // Например:
        country: '112',
        // dateFrom: "2024-01-01",
        // dateTo: "2024-12-31"
      };

      const response = await axios.post(
        'https://sandbox-api.datamark.by/contracts/agentsList',
        requestData,
        config,
      );

      return response.data;
    } catch (error) {
      this.logger.error('Data fetch error:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
      });
      throw error;
    }
  }

  getAllReports() {
    const files = fs
      .readdirSync(REPORTS_DIR)
      .filter((f) => f.endsWith('.json'));

    return files.map((filename) => {
      const fullPath = path.join(REPORTS_DIR, filename);
      const json = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));

      return {
        filename,
        Batch: json.Batch,
      };
    });
  }

  getReportByFilename(filename: string) {
    const fullPath = path.join(REPORTS_DIR, filename);

    if (!fs.existsSync(fullPath)) {
      throw new NotFoundException('Файл не найден');
    }

    const data = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));

    return {
      ...data,
      filename,
    };
  }

  deleteReport(filename: string) {
    const fullPath = path.join(REPORTS_DIR, filename);

    if (!fs.existsSync(fullPath)) {
      throw new NotFoundException('Файл не найден');
    }

    fs.unlinkSync(fullPath);
    return true;
  }
}
