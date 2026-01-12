import {
  Box,
  BoxStatus,
  CodeStatus,
  Pallet,
  PalletStatus,
  Prisma,
  ReportStatus,
} from '@/prisma/generated';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/core/prisma/prisma.service';
import {
  ChangePalletStatusDto,
  CreatePackagingDto,
} from './dto/create-packaging.dto';
import { MoveBoxDto } from './dto/move-code.dto';

@Injectable()
export class PackagingService {
  constructor(private prisma: PrismaService) {}

  async createReport(dto: CreatePackagingDto) {
    // console.log(dto, '02002020');
    return this.prisma.$transaction(async (tx) => {
      // 1️⃣ Проверяем существующие коды (теперь вытягиваем product.code)
      const allCodes = dto.units.boxes.flatMap((b) =>
        b.products.map((p) => p.code),
      );

      const existing = await tx.codes.findMany({
        where: { code: { in: allCodes } },
        select: { code: true },
      });

      if (existing.length > 0) {
        throw new ConflictException(
          `Найдены существующие коды в БД: ${existing.map((x) => x.code).join(', ')}`,
        );
      }

      // 2️⃣ Создаём Report
      const report = await tx.reports.create({
        data: {
          // startDate: new Date(dto.StartDate),
          // endDate: new Date(dto.EndDate),
          agent: dto.agent,
          name: dto.name,
          fullName: dto.fullName,
          productBarcode: dto.productBarcode,
          volume: dto.volume,
          contractorEgaisId: dto.contractorEgaisId,
          // externalCode: dto.externalCode,
          expirationDate: dto.expirationDate,
          labelBox: dto.labelBox,
          labelPallet: dto.labelPallet,
          productionPlan: dto.production_plan,
          orderNumber: dto.order_number,
          qualityCertificate: dto.quality_certificate,
          piecesPerPackage: dto.pieces_per_package,
          packagingPerPallet: dto.packaging_per_pallet,
          labelsPerBox: dto.labels_per_box,
          labelsPerPallet: dto.labels_per_pallet,
          nl: dto.NL,
          adInfo1: dto.adInfo1,
          adInfo2: dto.adInfo2,
          operatingHours: dto.operatingHours,
          db: dto.db,
          docId: dto.docId,
          dateManufacture: dto.date_manufacture,
          batch: dto.batch,
          status: ReportStatus.IN_STOCK,
        },
      });

      // 3️⃣ Создаем паллеты пакетно
      const palletsData = dto.units.pallets.map((p, i) => ({
        palletNumber: i + 1,
        palletLabel: p.name,
        status: PalletStatus.ACTIVE,
        reportId: report.id,
      }));

      await tx.pallet.createMany({ data: palletsData });

      // Получаем id паллет
      const palletsFromDb = await tx.pallet.findMany({
        where: { reportId: report.id },
      });

      const palletMap = new Map<string, Pallet>();
      palletsFromDb.forEach((p) => palletMap.set(p.palletLabel!, p));

      // 4️⃣ Создаём коробки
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

      // Получаем id коробок
      const boxesFromDb = await tx.box.findMany({
        where: { reportId: report.id },
      });

      const boxMap = new Map<string, Box>();
      boxesFromDb.forEach((b) => boxMap.set(b.boxLabel!, b));

      // 5️⃣ Создаём коды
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
            code: product.code, // ⬅️ теперь из объекта
            akciz: product.akciz, // ⬅️ теперь тоже из объекта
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
      console.log('reportEnd', report);
      return report;
    });
  }

  // async getAllReport() {
  //   const allReport = this.prisma.reports.findMany({
  //     include: { codes: true },
  //   });

  //   if (!allReport) {
  //     throw new NotFoundException('Не удалось получить файлы фасовок');
  //   }

  //   return allReport;
  // }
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

  // async moveBox(dto: MoveBoxDto) {
  //   const { boxNumber, reportId, newPalletNumber } = dto;

  //   // 1️⃣ Находим коробку
  //   const box = await this.prisma.box.findFirst({
  //     where: { boxNumber, reportId },
  //   });

  //   if (!box) {
  //     throw new NotFoundException('Box not found in this report');
  //   }

  //   // 2️⃣ Находим паллету, куда хотим переместить коробку
  //   const pallet = await this.prisma.pallet.findFirst({
  //     where: { reportId, palletNumber: newPalletNumber },
  //   });

  //   if (!pallet) {
  //     throw new NotFoundException(
  //       `Pallet ${newPalletNumber} not found in this report`,
  //     );
  //   }

  //   if (pallet.status === 'ARCHIVED') {
  //     throw new ConflictException('Cannot move box to archived pallet');
  //   }

  //   // 3️⃣ Обновляем коробку — указываем новую паллету
  //   await this.prisma.box.update({
  //     where: { id: box.id },
  //     data: { palletId: pallet.id },
  //   });

  //   // 4️⃣ Обновляем все коды, связанные с этой коробкой
  //   await this.prisma.codes.updateMany({
  //     where: { boxId: box.id },
  //     data: {
  //       palletNumber: pallet.palletNumber,
  //       palletLabel: pallet.palletLabel,
  //     },
  //   });

  //   return {
  //     success: true,
  //     message: `Box ${box.boxLabel} moved to pallet ${pallet.palletLabel}`,
  //   };
  // }

  // async moveBox(dto: MoveBoxDto) {
  //   const { boxNumber, reportId, newPalletNumber } = dto;

  //   // Находим коробку
  //   const box = await this.prisma.box.findFirst({
  //     where: { boxNumber, reportId },
  //   });

  //   if (!box) {
  //     throw new NotFoundException('Box not found in this report');
  //   }

  //   // Находим паллету
  //   const pallet = await this.prisma.pallet.findFirst({
  //     where: { reportId, palletNumber: newPalletNumber },
  //   });

  //   if (!pallet) {
  //     throw new NotFoundException(
  //       `Pallet ${newPalletNumber} not found in this report`,
  //     );
  //   }

  //   if (pallet.status === 'ARCHIVED') {
  //     throw new ConflictException('Cannot move box to archived pallet');
  //   }

  //   // Обновляем коробку — указываем новую паллету
  //   await this.prisma.box.update({
  //     where: { id: box.id },
  //     data: { palletId: pallet.id },
  //   });

  //   // Обновляем все коды, связанные с этой коробкой
  //   await this.prisma.codes.updateMany({
  //     where: { boxId: box.id },
  //     data: {
  //       palletNumber: pallet.palletNumber,
  //       palletLabel: pallet.palletLabel,
  //     },
  //   });

  //   // Если паллета была пустая, делаем её активной
  //   if (pallet.status === 'EMPTY') {
  //     await this.prisma.pallet.update({
  //       where: { id: pallet.id },
  //       data: { status: 'ACTIVE' },
  //     });
  //   }

  //   return {
  //     success: true,
  //     message: `Box ${box.boxLabel} moved to pallet ${pallet.palletLabel}`,
  //   };
  // }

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

  // async getAvailablePalletsForBox(reportId: string, boxNumber: number) {
  //   // Доступность паллет, для конкретной коробки, не включая собственную
  //   // сначала узнаём, на какой паллете сейчас эта коробка
  //   const currentBox = await this.prisma.codes.findFirst({
  //     where: { reportId, boxNumber },
  //     select: { palletNumber: true },
  //   });

  //   if (!currentBox) {
  //     throw new NotFoundException('Коробка не найдена');
  //   }

  //   // теперь достаём все уникальные паллеты для этой фасовки, кроме текущей
  //   const pallets = await this.prisma.codes.findMany({
  //     distinct: ['palletNumber'],
  //     where: {
  //       reportId,
  //       palletNumber: {
  //         not: currentBox.palletNumber,
  //         // not: null,
  //       },
  //     },
  //     select: {
  //       palletNumber: true,
  //       palletLabel: true,
  //     },
  //   });

  //   return pallets.map((p) => [p.palletNumber, p.palletLabel]);
  // }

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

  // Расформировать паллету — снять все коробки, но паллету оставить
  // async unpackPallet(palletNumber: number, reportId: string) {
  //   await this.prisma.$transaction(async (tx) => {
  //     // Обнуляем паллету у всех кодов
  //     await tx.codes.updateMany({
  //       where: { palletNumber, reportId },
  //       data: { palletNumber: null, palletLabel: null },
  //     });

  //     // Обновляем статус паллеты
  //     await tx.pallet.updateMany({
  //       where: { palletNumber, reportId },
  //       data: { status: 'EMPTY' },
  //     });
  //   });
  //   return { message: `Паллета ${palletNumber} расформирована` };
  // }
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
}
