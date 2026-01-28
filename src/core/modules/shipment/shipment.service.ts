import { PrismaService } from '@/src/core/prisma/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ShipmentService {
  constructor(private prisma: PrismaService) {}

  async getGtin(): Promise<string[]> {
    const reports = await this.prisma.reports.findMany({
      select: { gtin: true },
    });
    return [...new Set(reports.map((item) => item.gtin))];
  }

  async getReportsForGtin(gtins: string[]) {
    const grouped = await this.prisma.codes.groupBy({
      by: ['reportId'],
      where: {
        status: 'IN_STOCK',
        report: {
          gtin: {
            in: gtins,
          },
        },
      },
      _count: {
        _all: true,
      },
    });

    const reports = await this.prisma.reports.findMany({
      where: {
        id: { in: grouped.map((g) => g.reportId) },
      },
      select: {
        id: true,
        gtin: true,
      },
    });

    const map = new Map(reports.map((r) => [r.id, r.gtin]));

    const result: Record<string, number> = {};

    for (const item of grouped) {
      const gtin = map.get(item.reportId);
      if (!gtin) continue;
      result[gtin] = (result[gtin] ?? 0) + item._count._all;
    }

    const a = Object.entries(result).map(([gtin, count]) => ({
      gtin,
      count,
    }));

    return a;
  }

  async getCodesForReport(gtin: string) {
    return this.prisma.codes.findMany({
      where: {
        report: {
          gtin: gtin, // 🔥 фильтрация через relation
        },

        // status: 'IN_STOCK', // если нужно
      },
      select: {
        code: true,
        boxLabel: true,
        palletLabel: true,
      },
    });
  }
}
