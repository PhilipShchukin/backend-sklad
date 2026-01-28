import {
  Box,
  BoxStatus,
  CodeStatus,
  Pallet,
  PalletStatus,
  Prisma,
  Reports,
  ReportStatus,
  ReportStatusMarking,
} from '@/prisma/generated';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/core/prisma/prisma.service';
import {
  AddManufactureDto,
  ManufactureReportResponseDto,
} from './dto/add-manufacture.dto';
import {
  ChangePalletStatusDto,
  CreatePackagingDto,
} from './dto/create-packaging.dto';
import { MoveBoxDto } from './dto/move-code.dto';

import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

import { formatDateToYYYYMMDD } from '@/src/utils/formatDate';
import { AuthService } from '../auth/auth.service';
import { MarkingApiConfig } from '../auth/config/marking-api.config';
import { markingApiConfig } from '../auth/config/marking.config';
import { IApiResponse } from '../auth/interfaces/api-response.interface';
export enum ProductType {
  Cosmetics = 'cosmetics',
}

@Injectable()
export class PackagingService {
  constructor(
    private prisma: PrismaService,
    private readonly httpService: HttpService,
    private readonly authService: AuthService,
  ) {}

  private async ensureAuthenticated() {
    const { username, password } = markingApiConfig;
    if (!this.authService.getToken()) {
      await this.authService.login({
        username,
        password,
        is_rules_agree: true,
      });
    }
    return this.authService.getAuthConfig();
  }

  async createReport(dto: CreatePackagingDto) {
    // 1️⃣ Сначала ТОЛЬКО работа с БД
    const { report, codesData } = await this.prisma.$transaction(async (tx) => {
      const allCodes = dto.units.boxes.flatMap((b) => b.products);

      const existing = await tx.codes.findMany({
        where: { code: { in: allCodes } },
        select: { code: true },
      });

      if (existing.length > 0) {
        throw new ConflictException(
          `Найдены существующие коды в БД: ${existing
            .map((x) => x.code)
            .join(', ')}`,
        );
      }

      const report = await tx.reports.create({
        data: {
          gtin: dto.gtin,
          // name: dto.name,
          dateManufacture: dto.ManufactureDate,
          bbd: dto.BBD,
          batch: dto.Batch,
          status: ReportStatus.IN_STOCK,
          marking: ReportStatusMarking.PENDING,
        },
      });

      const palletsData = dto.units.pallets.map((p, i) => ({
        palletNumber: i + 1,
        palletLabel: p.name,
        status: PalletStatus.ACTIVE,
        reportId: report.id,
      }));

      await tx.pallet.createMany({ data: palletsData });

      const palletsFromDb = await tx.pallet.findMany({
        where: { reportId: report.id },
      });

      const palletMap = new Map<string, Pallet>();
      palletsFromDb.forEach((p) => palletMap.set(p.palletLabel!, p));

      const boxesData: Prisma.BoxCreateManyInput[] = dto.units.boxes.map(
        (box, i) => {
          const linkedPallet = dto.units.pallets.find((p) =>
            p.boxes.includes(box.name),
          );
          const pallet = linkedPallet ? palletMap.get(linkedPallet.name) : null;

          return {
            boxNumber: i + 1,
            boxLabel: box.name,
            status: BoxStatus.ACTIVE,
            reportId: report.id,
            palletId: pallet?.id ?? null,
          };
        },
      );

      await tx.box.createMany({ data: boxesData });

      const boxesFromDb = await tx.box.findMany({
        where: { reportId: report.id },
      });

      const boxMap = new Map<string, Box>();
      boxesFromDb.forEach((b) => boxMap.set(b.boxLabel!, b));

      const codesData: Prisma.CodesCreateManyInput[] = [];

      dto.units.boxes.forEach((box) => {
        const boxRec = boxMap.get(box.name);
        const linkedPallet = dto.units.pallets.find((p) =>
          p.boxes.includes(box.name),
        );
        const palletRec = linkedPallet
          ? palletMap.get(linkedPallet.name)
          : null;

        box.products.forEach((product) => {
          codesData.push({
            code: product,
            boxId: boxRec?.id,
            boxNumber: boxRec?.boxNumber,
            boxLabel: box.name,
            palletNumber: palletRec?.palletNumber ?? null,
            palletLabel: palletRec?.palletLabel ?? null,
            reportId: report.id,
            status: CodeStatus.IN_STOCK,
          });
        });
      });

      if (codesData.length > 0) {
        await tx.codes.createMany({ data: codesData });
      }

      return { report, codesData };
    });

    // 2️⃣ ВНЕ транзакции — внешний запрос + обновление статуса
    this.markingReportItem(codesData, report).catch(() => null);

    return report;
  }

  async markingReportItem(
    codesData: Prisma.CodesCreateManyInput[],
    report: Reports,
  ): Promise<void> {
    try {
      const codes = codesData.map((item) => item.code);

      const markingCodesForThePortal: AddManufactureDto = {
        group: ProductType.Cosmetics,
        labels: codes,
        params: {
          manufacture_date: formatDateToYYYYMMDD(report.dateManufacture),
          expiration_date: report.bbd,
          alcohol_percentage: 0,
        },
      };

      await this.addManufacture(markingCodesForThePortal);

      await this.prisma.reports.update({
        where: { id: report.id },
        data: {
          marking: ReportStatusMarking.COMPLETED,
        },
      });
    } catch (error) {
      await this.prisma.reports.update({
        where: { id: report.id },
        data: {
          marking: ReportStatusMarking.FAILED,
        },
      });

      console.error(
        `Ошибка при маркировке отчета ${report.id}:`,
        error?.message || error,
      );
    }
  }

  async getAllReport() {
    const allReport = await this.prisma.reports.findMany({
      include: {
        codes: true,
        pallets: true, // теперь будут возвращаться все паллеты
      },
    });

    if (!allReport) {
      throw new NotFoundException('Не удалось получить файлы фасовок');
    }

    return allReport;
  }

  async moveBox(dto: MoveBoxDto) {
    const { boxNumber, reportId, newPalletNumber } = dto;

    // 1️⃣ Находим коробку
    const box = await this.prisma.box.findFirst({
      where: { boxNumber, reportId },
    });
    if (!box) throw new NotFoundException('Box not found in this report');

    // 2️⃣ Сохраняем старую паллету (если была)
    const oldPalletId = box.palletId;

    // 3️⃣ Находим паллету назначения
    const newPallet = await this.prisma.pallet.findFirst({
      where: { reportId, palletNumber: newPalletNumber },
      include: { boxes: true },
    });
    if (!newPallet)
      throw new NotFoundException(
        `Pallet ${newPalletNumber} not found for this report`,
      );
    if (newPallet.status === 'ARCHIVED') {
      throw new ConflictException('Cannot move box to archived pallet');
    }

    await this.prisma.$transaction(async (tx) => {
      // 4️⃣ Перемещаем коробку
      await tx.box.update({
        where: { id: box.id },
        data: {
          palletId: newPallet.id,
          status: 'ACTIVE',
        },
      });

      // 5️⃣ Обновляем коды
      await tx.codes.updateMany({
        where: { boxNumber, reportId },
        data: {
          palletNumber: newPallet.palletNumber,
          palletLabel: newPallet.palletLabel,
        },
      });

      // 6️⃣ Обновляем статус новой паллеты
      await tx.pallet.update({
        where: { id: newPallet.id },
        data: { status: 'ACTIVE' },
      });

      // 7️⃣ Проверяем старую паллету и обновляем статус, если она теперь пустая
      if (oldPalletId) {
        const remainingBoxes = await tx.box.count({
          where: { palletId: oldPalletId },
        });
        if (remainingBoxes === 0) {
          await tx.pallet.update({
            where: { id: oldPalletId },
            data: { status: 'EMPTY' },
          });
        }
      }
    });

    return {
      success: true,
      message: `Box ${box.boxLabel} was moved to pallet ${newPallet.palletLabel}`,
    };
  }

  async deleteDB() {
    await this.prisma.$transaction(async (tx) => {
      // 1️⃣ Удаляем коды
      await tx.codes.deleteMany({});

      // 2️⃣ Удаляем коробки
      await tx.box.deleteMany({});

      // 3️⃣ Удаляем паллеты
      await tx.pallet.deleteMany({});

      // 4️⃣ Теперь можно удалить отчёты
      await tx.reports.deleteMany({});
    });
    return true;
  }

  async getAvailablePalletsForBox(reportId: string, boxNumber: number) {
    const currentBox = await this.prisma.codes.findFirst({
      where: { reportId, boxNumber },
      select: { palletNumber: true },
    });
    if (!currentBox) throw new NotFoundException('Коробка не найдена');

    const pallets = await this.prisma.pallet.findMany({
      where: {
        reportId,
        palletNumber: { not: currentBox.palletNumber },
      },
      select: { palletNumber: true, palletLabel: true, status: true },
    });

    // return pallets.map((p) => [p.palletNumber, p.palletLabel]);
    return pallets.map((p) => p.palletNumber);
  }

  async changeBoxStatus(
    reportId: string,
    boxNumber: number,
    statusChange: CodeStatus,
  ) {
    const changeStatus = await this.prisma.codes.updateMany({
      where: { reportId, boxNumber },
      data: {
        status: statusChange,
      },
    });
    if (changeStatus.count === 0) {
      throw new NotFoundException('Коробка не найдена');
    }

    return changeStatus;
  }
  async getBoxStatus(reportId: string, boxNumber: number) {
    const changeStatus = await this.prisma.codes.findFirst({
      where: { reportId, boxNumber },
      select: {
        status: true,
      },
    });
    if (!changeStatus) {
      throw new NotFoundException('Статус коробки не найден');
    }
    const allStatuses = Object.values(CodeStatus);
    const availableStatuses = allStatuses.filter(
      (status) => status !== changeStatus.status,
    );

    return availableStatuses;
  }

  async deletePalletForBox(reportId: string, boxNumber: number) {
    const changeStatus = await this.prisma.codes.updateMany({
      where: { reportId, boxNumber },
      data: {
        palletNumber: null,
        palletLabel: null,
      },
    });
    if (!changeStatus) {
      throw new NotFoundException('Коробка не найдена');
    }
    return true;
  }

  async changePalletStatus(dto: ChangePalletStatusDto) {
    const { palletNumber, reportId, status } = dto;

    // меняем статус у всех коробок, входящих в эту паллету
    const result = await this.prisma.codes.updateMany({
      where: { palletNumber, reportId },
      data: { status },
    });

    return {
      message: `Статус паллеты #${palletNumber} изменён на ${status}`,
      updatedCount: result.count,
    };
  }

  async unpackPallet(palletNumber: number, reportId: string) {
    // Находим паллету с коробками
    const pallet = await this.prisma.pallet.findFirst({
      where: { palletNumber, reportId },
      include: { boxes: true },
    });

    if (!pallet)
      throw new NotFoundException(`Pallet ${palletNumber} not found`);

    await this.prisma.$transaction(async (tx) => {
      // 1️⃣ Обнуляем паллету у всех кодов
      await tx.codes.updateMany({
        where: { palletNumber, reportId },
        data: { palletNumber: null, palletLabel: null },
      });

      // 2️⃣ Открепляем коробки от паллеты
      await tx.box.updateMany({
        where: { palletId: pallet.id },
        data: { palletId: null },
      });

      // 3️⃣ Обновляем статус паллеты на EMPTY
      await tx.pallet.update({
        where: { id: pallet.id },
        data: { status: 'EMPTY' },
      });
    });

    return { message: `Паллета ${palletNumber} расформирована` };
  }

  // Полное удаление паллеты вместе со всем содержимым
  async deletePallet(palletNumber: number, reportId: string) {
    await this.prisma.$transaction(async (tx) => {
      // Удаляем все коды, привязанные к паллете
      await tx.codes.deleteMany({
        where: { palletNumber, reportId },
      });

      // Удаляем запись о паллете
      await tx.pallet.deleteMany({
        where: { palletNumber, reportId },
      });
    });
    return { message: `Паллета ${palletNumber} полностью удалена` };
  }

  async unpackBox(boxNumber: number, reportId: string) {
    await this.prisma.$transaction(async (tx) => {
      await tx.codes.updateMany({
        where: { boxNumber, reportId },
        data: { boxNumber: null, boxLabel: null },
      });

      await tx.box.updateMany({
        where: { boxNumber, reportId },
        data: { status: 'EMPTY' },
      });
    });
    return { message: `Коробка ${boxNumber} расформирована` };
  }

  // Полное удаление коробки и всех её кодов
  async deleteBox(boxNumber: number, reportId: string) {
    await this.prisma.$transaction(async (tx) => {
      await tx.codes.deleteMany({
        where: { boxNumber, reportId },
      });

      await tx.box.deleteMany({
        where: { boxNumber, reportId },
      });
    });
    return { message: `Коробка ${boxNumber} полностью удалена` };
  }

  async addManufacture(
    dto: AddManufactureDto,
  ): Promise<IApiResponse<ManufactureReportResponseDto>> {
    try {
      const config = await this.ensureAuthenticated();
      // console.log('addManufacture', config);

      const response = await firstValueFrom(
        this.httpService.post<IApiResponse<ManufactureReportResponseDto>>(
          `${MarkingApiConfig.BASE_URL}/v3/reports/addManufacture`,
          dto,
          config,
        ),
      );

      return response.data;
    } catch (error) {
      console.error(
        'Add manufacture error:',
        error.response?.data || error.message,
      );
      throw new Error(
        error.response?.data?.detail || 'Failed to add manufacture',
      );
    }
  }
}
