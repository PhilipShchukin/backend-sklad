import { NomenkulatureAgentService } from './nomenkulature-agent.service';

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import {
  CreateCounterpartyDto,
  UpdateCounterpartyDto,
} from './dto/counterparty.dto';
import {
  CreateNomenclatureDto,
  UpdateNomenclatureDto,
} from './dto/nomenclature.dto';

@Controller('table')
export class NomenkulatureAgentController {
  constructor(
    private readonly nomenkulatureAgentService: NomenkulatureAgentService,
  ) {}

  @Post('agent-create')
  create(@Body() createCounterpartyDto: CreateCounterpartyDto) {
    return this.nomenkulatureAgentService.create(createCounterpartyDto);
  }

  @Get('agent-find-all')
  findAll() {
    return this.nomenkulatureAgentService.findAll();
  }

  @Get('agent-find-one/:id')
  findOne(@Param('id') id: string) {
    console.log('111');
    return this.nomenkulatureAgentService.findOne(id);
  }

  @Get('agent-find-by-code/:code')
  findByCode(@Param('code') code: string) {
    return this.nomenkulatureAgentService.findByCode(code);
  }

  @Patch('agent-update/:id')
  update(
    @Param('id') id: string,
    @Body() updateCounterpartyDto: UpdateCounterpartyDto,
  ) {
    return this.nomenkulatureAgentService.update(id, updateCounterpartyDto);
  }

  @Delete('agent-delete/:id')
  remove(@Param('id') id: string) {
    return this.nomenkulatureAgentService.remove(id);
  }

  @Post('nomenkulature-create')
  createNomenclature(@Body() createNomenclatureDto: CreateNomenclatureDto) {
    console.log('я тут был2222222');
    return this.nomenkulatureAgentService.createNomenclature(
      createNomenclatureDto,
    );
  }

  @Get('nomenkulature-find-all')
  findAllNomenclature() {
    console.log('Контроллер получения всех номенкулатур');

    return this.nomenkulatureAgentService.findAllNomenclature();
  }

  @Get('nomenkulature-find-one/:id')
  findOneNomenclature(@Param('id') id: string) {
    return this.nomenkulatureAgentService.findOneNomenclature(id);
  }

  @Get('nomenkulature-find-by-code/:code')
  findByCodeNomenclature(@Param('code') code: string) {
    return this.nomenkulatureAgentService.findByCodeNomenclature(code);
  }

  @Patch('nomenkulature-update/:id')
  updateNomenclature(
    @Param('id') id: string,
    @Body() updateNomenclatureDto: UpdateNomenclatureDto,
  ) {
    console.log('nomenkulature-update', id);
    return this.nomenkulatureAgentService.updateNomenclature(
      id,
      updateNomenclatureDto,
    );
  }

  @Delete('nomenkulature-delete/:id')
  removeNomenclature(@Param('id') id: string) {
    console.log('я тут был трижды', id);

    return this.nomenkulatureAgentService.removeNomenclature(id);
  }
}
