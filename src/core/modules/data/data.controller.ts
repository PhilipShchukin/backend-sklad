import { Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { DataService } from './data.service';

@Controller('data')
export class DataController {
  constructor(private readonly dataService: DataService) {}

  @Post('agents')
  async getAgents() {
    const a = this.dataService.getAgentsList();
    return a;
  }

  @Get('report-nest-all')
  getAll() {
    console.log('report-nest-all');
    return this.dataService.getAllReports();
  }

  @Get('report-nest-one/:filename')
  getOne(@Param('filename') filename: string) {
    return this.dataService.getReportByFilename(filename);
  }

  @Delete('report-nest-delete/:filename')
  delete(@Param('filename') filename: string) {
    return this.dataService.deleteReport(filename);
  }
}
