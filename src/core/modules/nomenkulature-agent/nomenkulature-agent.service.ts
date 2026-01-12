import { PrismaService } from '@/src/core/prisma/prisma.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateCounterpartyDto,
  UpdateCounterpartyDto,
} from './dto/counterparty.dto';
import {
  CreateNomenclatureDto,
  UpdateNomenclatureDto,
} from './dto/nomenclature.dto';

@Injectable()
export class NomenkulatureAgentService {
  constructor(private prisma: PrismaService) {}

  async create(createCounterpartyDto: CreateCounterpartyDto) {
    console.log('createAgent', createCounterpartyDto);
    return this.prisma.contractor.create({
      data: createCounterpartyDto,
    });
  }

  async findAll() {
    return this.prisma.contractor.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const counterparty = await this.prisma.contractor.findUnique({
      where: { id },
    });
    console.log('id');
    if (!counterparty) {
      throw new NotFoundException(`Контрагент с ID ${id} не найден`);
    }
    console.log('id222');

    return counterparty;
  }

  async findByCode(code: string) {
    const counterparty = await this.prisma.contractor.findFirst({
      where: { code },
    });

    if (!counterparty) {
      throw new NotFoundException(`Контрагент с кодом ${code} не найден`);
    }

    return counterparty;
  }

  async update(id: string, updateCounterpartyDto: UpdateCounterpartyDto) {
    await this.findOne(id);

    return this.prisma.contractor.update({
      where: { id },
      data: updateCounterpartyDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.contractor.delete({
      where: { id },
    });
  }
  ///nom

  async createNomenclature(createNomenclatureDto: CreateNomenclatureDto) {
    // const { ...nomenclatureData } = createNomenclatureDto;
    const { ...nomenclatureData } = createNomenclatureDto;

    return this.prisma.nomenclature.create({
      data: {
        ...nomenclatureData,
      },
      include: {
        contractor: true,
      },
    });
  }

  async findAllNomenclature() {
    return this.prisma.nomenclature.findMany({
      include: {
        contractor: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOneNomenclature(id: string) {
    const nomenclature = await this.prisma.nomenclature.findUnique({
      where: { id },
      include: {
        contractor: true,
      },
    });

    if (!nomenclature) {
      throw new NotFoundException(`Номенклатура с ID ${id} не найдена`);
    }

    return nomenclature;
  }

  async findByCodeNomenclature(code: string) {
    // const nomenclature = await this.prisma.nomenclature.findUnique({
    const nomenclature = await this.prisma.nomenclature.findFirst({
      where: { code },
      include: {
        contractor: true,
      },
    });

    if (!nomenclature) {
      throw new NotFoundException(`Номенклатура с кодом ${code} не найдена`);
    }

    return nomenclature;
  }

  async updateNomenclature(
    id: string,
    updateNomenclatureDto: UpdateNomenclatureDto,
  ) {
    const { ...nomenclatureData } = updateNomenclatureDto;

    return this.prisma.nomenclature.update({
      where: { id },
      data: {
        ...nomenclatureData,
      },
      include: {
        contractor: true,
      },
    });
  }

  async removeNomenclature(id: string) {
    // await this.findOne(id);
    return this.prisma.nomenclature.delete({
      where: { id },
    });
  }
}
