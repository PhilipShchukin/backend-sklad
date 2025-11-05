import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/prisma/prisma.service';
import { CreateShipmentTaskDto } from './dto/shipment-task.dto';

@Injectable()
export class ShipmentTaskService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateShipmentTaskDto) {
    return this.prisma.shipmentTask.create({
      data: {
        group: dto.group,
        shippingDoc: dto.shippingDoc,
        nomerTn: dto.nomerTn,
        country: dto.country,
        agent: dto.agent,
        contract: dto.contract,
        currency: dto.currency,
        operationDate: new Date(dto.operationDate),
        plannedDate: dto.plannedDate ? new Date(dto.plannedDate) : null,
        statusCollect: dto.statusCollect ?? 'NOT_COLLECTED',
        statusShip: dto.statusShip ?? 'FORMING',
        products: {
          create: dto.products.map((p) => ({
            templateId: p.templateId,
            cost: p.cost,
            tax: p.tax,
            currency: p.currency,
            plannedQty: p.plannedQty,
          })),
        },
      },
      include: { products: true },
    });
  }

  async findAll() {
    return this.prisma.shipmentTask.findMany({
      include: { products: { include: { template: true } }, scans: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.shipmentTask.findUnique({
      where: { id },
      include: {
        products: { include: { template: true, scans: true } },
        scans: true,
      },
    });
  }
}
