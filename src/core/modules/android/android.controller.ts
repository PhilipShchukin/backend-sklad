import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AndroidService } from './android.service';
import { ScanDto, UnscanDto } from './dto/scan.dto';

@Controller('android')
export class AndroidController {
  constructor(private readonly androidService: AndroidService) {}

  // GET /files
  @Get('find-all')
  getAll() {
    console.log('find-all');
    return this.androidService.getAllJsonFiles();
  }

  // GET /files/:name
  @Get('find-one/:name')
  getOne(@Param('name') name: string) {
    console.log('name', name);
    return this.androidService.getJsonFile(name);
  }

  // Сканирование коробки или паллеты
  // @Post('scan/:shipmentName')
  // async scan(
  //   @Param('shipmentName') shipmentName: string,
  //   @Body() dto: ScanDto,
  // ) {
  //   console.log('scan', dto);
  //   const box = '0104810272003892112601221043\u001d302\u001d212';
  //   return this.androidService.scan(shipmentName, dto.code, dto.target);
  // }

  // // Отмена сканирования
  // @Post('unscan/:shipmentName')
  // async unscan(
  //   @Param('shipmentName') shipmentName: string,
  //   @Body() dto: UnscanDto,
  // ) {
  //   if (dto.target === 'BOX') {
  //     return this.androidService.unscanBox(shipmentName, dto.code);
  //   } else {
  //     return this.androidService.unscanPallet(shipmentName, dto.code);
  //   }
  // }

  // Сканирование
  @Post('scan/:shipmentName')
  async scan(
    @Param('shipmentName') shipmentName: string,
    @Body() dto: ScanDto,
  ) {
    return this.androidService.scan(shipmentName, dto.code, dto.target);
  }

  // Отмена сканирования
  @Post('unscan/:shipmentName')
  async unscan(
    @Param('shipmentName') shipmentName: string,
    @Body() dto: UnscanDto,
  ) {
    return this.androidService.unscan(shipmentName, dto.code, dto.target);
  }

  @Get('labubu/:shipmentName')
  labubu(@Param('shipmentName') shipmentName: string) {
    console.log('shipmentName', shipmentName);
    return this.androidService.finalizeShipmentFile(shipmentName);
  }
}
