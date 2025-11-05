import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/prisma/prisma.service';
import {
  CreateProductTemplateDto,
  UpdateProductTemplateDto,
} from './dto/product-template.dto';

@Injectable()
export class ProductTemplateService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateProductTemplateDto) {
    return this.prisma.productTemplate.create({
      data: {
        gtin: dto.gtin,
        name: dto.name,
        description: dto.description,
        manufactureDate: dto.manufactureDate,
        bbd: dto.bbd,
        certificates: {
          create: dto.certificates || [],
        },
      },
      include: { certificates: true },
    });
  }

  async findAll() {
    return this.prisma.productTemplate.findMany({
      include: { certificates: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const template = await this.prisma.productTemplate.findUnique({
      where: { id },
      include: { certificates: true },
    });
    if (!template) throw new NotFoundException('Шаблон не найден');
    return template;
  }

  async update(id: string, dto: UpdateProductTemplateDto) {
    const template = await this.prisma.productTemplate.update({
      where: { id },
      data: {
        ...dto,
        certificates: dto.certificates
          ? {
              deleteMany: {}, // очищаем старые сертификаты
              create: dto.certificates,
            }
          : undefined,
      },
      include: { certificates: true },
    });
    return template;
  }

  async remove(id: string) {
    await this.prisma.certificate.deleteMany({
      where: { templateId: id },
    });
    return this.prisma.productTemplate.delete({
      where: { id },
    });
  }
}
