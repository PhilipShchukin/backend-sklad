import { PrismaService } from '@/src/core/prisma/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ShipmentService {
  constructor(private prisma: PrismaService) {}

  async getAgents(): Promise<string[]> {
    const reports = await this.prisma.reports.findMany({
      select: { agent: true },
    });
    console.log(reports, 'report');
    return [...new Set(reports.map((item) => item.agent))];
  }

  async getReportsForAgent(agent: string) {
    // Получаем все отчеты для агента
    const reports = await this.prisma.reports.findMany({
      where: { agent },
    });

    // Считаем количество кодов для каждого отчета
    const reportsWithCounts = await Promise.all(
      reports.map(async (report) => {
        const codesCount = await this.prisma.codes.count({
          where: { reportId: report.id, status: 'IN_STOCK' },
        });

        return {
          id: report.id,
          // startDate: report.startDate,
          // endDate: report.endDate,
          orderNumber: report.orderNumber,
          contractorEgaisId: report.contractorEgaisId,
          agent: report.agent,
          dateManufacture: report.dateManufacture,
          batch: report.batch,
          name: report.name,
          description: report.description,
          status: report.status,
          createdAt: report.createdAt,
          updatedAt: report.updatedAt,
          codesCount,
        };
      }),
    );
    console.log('reportsWithCounts', reportsWithCounts);
    return reportsWithCounts;
  }

  async getCodesForReport(reportId: string) {
    // выбираем только нужные поля; фильтр по статус (IN_STOCK) — при необходимости

    // return this.prisma.box.findMany({
    //   where: {
    //     reportId
    //   },
    //   select: {
    //     codes:true
    //   }
    // })

    return this.prisma.codes.findMany({
      where: {
        reportId,
        // status: 'IN_STOCK'  // если нужно фильтровать
      },
      select: {
        code: true,
        boxLabel: true,
        palletLabel: true,
      },
    });
  }

  // // 1. Список уникальных продуктов
  // async getUniqueProducts() {
  //   const products = await this.prisma.reports.groupBy({
  //     by: ['gtin', 'name'],
  //   });

  //   // на фронт отправляем только имя и gtin
  //   return products.map((p) => ({
  //     gtin: p.gtin,
  //     name: p.name,
  //   }));
  // }

  // // 2. Количество доступных кодов IN_STOCK
  // async getStockByGtin(gtin: string) {
  //   const count = await this.prisma.codes.count({
  //     where: { gtin, status: 'IN_STOCK' },
  //   });

  //   return { gtin, count };
  // }
}
