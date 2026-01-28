import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { promises as fs } from 'fs';
import * as path from 'path';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AndroidService {
  private readonly storagePath: string;
  constructor(
    private prisma: PrismaService,
    private readonly config: ConfigService,
  ) {
    this.storagePath = this.config.get<string>('TASKS_STORAGE_PATH');
    if (!this.storagePath) {
      throw new Error('TASKS_STORAGE_PATH is not defined');
    }
  }

  async getJsonFile(fileName: string): Promise<any> {
    const filePath = path.join(this.storagePath, `${fileName}.json`);

    try {
      const file = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(file);
    } catch (error) {
      throw new NotFoundException(`Файл ${fileName}.json не найден`);
    }
  }

  async getAllJsonFiles(): Promise<{ name: string; data: any }[]> {
    const files = await fs.readdir(this.storagePath);

    const jsonFiles = files.filter((f) => f.endsWith('.json'));

    return Promise.all(
      jsonFiles.map(async (file) => {
        const content = await fs.readFile(
          path.join(this.storagePath, file),
          'utf-8',
        );

        return {
          name: file.replace('.json', ''),
          data: JSON.parse(content),
        };
      }),
    );
  }

  async saveJson(fileName: string, data: any) {
    const filePath = path.join(this.storagePath, `${fileName}.json`);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  async appendCodeToJson(
    shipmentName: string,
    gtin: string,
    payload: { type: 'BOX' | 'PALLET'; id: string; quantity: number },
  ) {
    const json = await this.getJsonFile(shipmentName);

    const label = json.labels?.find((l) => l.gtin === gtin);
    if (!label) {
      throw new NotFoundException(`Label ${gtin} not found in task json`);
    }

    label.codes ??= [];

    // Ищем существующую запись
    const existingIndex = label.codes.findIndex(
      (c) => c.type === payload.type && c.id === payload.id,
    );

    if (existingIndex >= 0) {
      // Обновляем существующую запись
      label.codes[existingIndex] = {
        ...label.codes[existingIndex],
        quantity: payload.quantity, // Обновляем количество
      };
    } else {
      // Добавляем новую запись
      label.codes.push({
        type: payload.type,
        id: payload.id,
        count: payload.quantity, // Используем count как в примере
      });
    }

    // Обновляем статус, если собрано нужное количество
    const totalScanned = label.codes.reduce((sum, code) => sum + code.count, 0);
    if (totalScanned >= label.quantity) {
      label.status = 'SHIPPED';
    } else {
      label.status = 'RESERVE';
    }

    await this.saveJson(shipmentName, json);
  }

  async removeCodeFromJson(
    shipmentName: string,
    type: 'BOX' | 'PALLET',
    id: string,
  ) {
    const json = await this.getJsonFile(shipmentName);

    for (const label of json.labels ?? []) {
      label.codes = (label.codes ?? []).filter(
        (c) => !(c.type === type && c.id === id),
      );
    }

    await this.saveJson(shipmentName, json);
  }

  // ===========================
  // PUBLIC API
  // ===========================

  async scan(shipmentName: string, code: string, target: 'BOX' | 'PALLET') {
    return target === 'BOX'
      ? this.scanBox(shipmentName, code)
      : this.scanPallet(shipmentName, code);
  }

  async unscan(shipmentName: string, code: string, target: 'BOX' | 'PALLET') {
    return target === 'BOX'
      ? this.unscanBox(shipmentName, code)
      : this.unscanPallet(shipmentName, code);
  }

  // ===========================
  // BOX
  // ===========================

  // async scanBox(shipmentName: string, code: string) {
  //   console.log('scanBox', code);
  //   const box = await this.prisma.box.findFirst({
  //     where: { boxLabel: code },
  //     include: {
  //       pallet: {
  //         include: { boxes: true },
  //       },
  //       codes: true,
  //       report: true,
  //     },
  //   });

  //   if (!box) throw new NotFoundException('BOX not found');

  //   if (box.status !== 'ACTIVE') {
  //     throw new BadRequestException('BOX already scanned');
  //   }

  //   if (box.pallet && ['SHIPPED', 'ARCHIVED'].includes(box.pallet.status)) {
  //     throw new BadRequestException('Pallet is not available');
  //   }

  //   await this.prisma.$transaction([
  //     this.prisma.codes.updateMany({
  //       where: { boxId: box.id, status: 'IN_STOCK' },
  //       data: { status: 'RESERVE' },
  //     }),

  //     this.prisma.box.update({
  //       where: { id: box.id },
  //       data: { status: 'RESERVE' },
  //     }),

  //     ...(box.pallet
  //       ? [
  //           this.prisma.pallet.update({
  //             where: { id: box.pallet.id },
  //             data: { status: 'RESERVE' },
  //           }),
  //         ]
  //       : []),
  //   ]);

  //   return {
  //     type: 'BOX',
  //     label: code,
  //     quantity: box.codes.length,
  //   };
  // }

  // async unscanBox(shipmentName: string, code: string) {
  //   const box = await this.prisma.box.findFirst({
  //     where: { boxLabel: code },
  //     include: {
  //       pallet: {
  //         include: { boxes: true },
  //       },
  //       codes: true,
  //     },
  //   });

  //   if (!box) throw new NotFoundException('BOX not found');

  //   if (box.status !== 'RESERVE') {
  //     throw new BadRequestException('BOX is not scanned');
  //   }

  //   await this.prisma.$transaction([
  //     this.prisma.codes.updateMany({
  //       where: { boxId: box.id },
  //       data: { status: 'IN_STOCK' },
  //     }),

  //     this.prisma.box.update({
  //       where: { id: box.id },
  //       data: { status: 'ACTIVE' },
  //     }),
  //   ]);

  //   if (box.pallet) {
  //     const hasReservedBoxes = box.pallet.boxes.some(
  //       (b) => b.id !== box.id && b.status === 'RESERVE',
  //     );

  //     if (!hasReservedBoxes) {
  //       await this.prisma.pallet.update({
  //         where: { id: box.pallet.id },
  //         data: { status: 'ACTIVE' },
  //       });
  //     }
  //   }
  //   return {
  //     type: 'BOX',
  //     label: code,
  //     unscanned: true,
  //   };
  // }

  // ===========================
  // PALLET
  // ===========================

  // async scanPallet(shipmentName: string, code: string) {
  //   console.log('scanPallet', code);

  //   const pallet = await this.prisma.pallet.findFirst({
  //     where: { palletLabel: code },
  //     include: {
  //       boxes: {
  //         include: { codes: true },
  //       },
  //     },
  //   });

  //   if (!pallet) throw new NotFoundException('PALLET not found');

  //   if (pallet.status !== 'ACTIVE') {
  //     throw new BadRequestException('PALLET already scanned');
  //   }

  //   const hasReservedBoxes = pallet.boxes.some(
  //     (box) => box.status === 'RESERVE',
  //   );

  //   if (hasReservedBoxes) {
  //     throw new BadRequestException('PALLET contains already scanned BOX');
  //   }

  //   await this.prisma.$transaction([
  //     this.prisma.codes.updateMany({
  //       where: {
  //         boxId: { in: pallet.boxes.map((b) => b.id) },
  //         status: 'IN_STOCK',
  //       },
  //       data: { status: 'RESERVE' },
  //     }),

  //     this.prisma.box.updateMany({
  //       where: { palletId: pallet.id },
  //       data: { status: 'RESERVE' },
  //     }),

  //     this.prisma.pallet.update({
  //       where: { id: pallet.id },
  //       data: { status: 'RESERVE' },
  //     }),
  //   ]);

  //   const quantity = pallet.boxes.reduce(
  //     (sum, box) => sum + box.codes.length,
  //     0,
  //   );

  //   return {
  //     type: 'PALLET',
  //     label: code,
  //     quantity,
  //   };
  // }

  // async unscanPallet(shipmentName: string, code: string) {
  //   const pallet = await this.prisma.pallet.findFirst({
  //     where: { palletLabel: code },
  //     include: { boxes: true },
  //   });

  //   if (!pallet) throw new NotFoundException('PALLET not found');

  //   if (pallet.status !== 'RESERVE') {
  //     throw new BadRequestException('PALLET is not scanned');
  //   }

  //   await this.prisma.$transaction([
  //     this.prisma.codes.updateMany({
  //       where: { box: { palletId: pallet.id } },
  //       data: { status: 'IN_STOCK' },
  //     }),

  //     this.prisma.box.updateMany({
  //       where: { palletId: pallet.id },
  //       data: { status: 'ACTIVE' },
  //     }),

  //     this.prisma.pallet.update({
  //       where: { id: pallet.id },
  //       data: { status: 'ACTIVE' },
  //     }),
  //   ]);

  //   return {
  //     type: 'PALLET',
  //     label: code,
  //     unscanned: true,
  //   };
  // }

  async scanBox(shipmentName: string, code: string) {
    console.log('scanBox', code);
    const box = await this.prisma.box.findFirst({
      where: { boxLabel: code },
      include: {
        pallet: {
          include: { boxes: true },
        },
        codes: true,
        report: true,
      },
    });

    if (!box) throw new NotFoundException('BOX not found');

    if (box.status !== 'ACTIVE') {
      throw new BadRequestException('BOX already scanned');
    }

    if (box.pallet && ['SHIPPED', 'ARCHIVED'].includes(box.pallet.status)) {
      throw new BadRequestException('Pallet is not available');
    }

    await this.prisma.$transaction([
      this.prisma.codes.updateMany({
        where: { boxId: box.id, status: 'IN_STOCK' },
        data: { status: 'RESERVE' },
      }),

      this.prisma.box.update({
        where: { id: box.id },
        data: { status: 'RESERVE' },
      }),

      ...(box.pallet
        ? [
            this.prisma.pallet.update({
              where: { id: box.pallet.id },
              data: { status: 'RESERVE' },
            }),
          ]
        : []),
    ]);

    // ВАЖНО: Обновляем JSON файл
    // Ищем label по GTIN из report
    if (box.report?.gtin) {
      await this.appendCodeToJson(shipmentName, box.report.gtin, {
        type: 'BOX',
        id: box.boxLabel, // или box.boxLabel, если нужно хранить код
        quantity: box.codes.length, // количество кодов в коробке
      });
    }

    return {
      type: 'BOX',
      label: code,
      quantity: box.codes.length,
    };
  }

  async unscanBox(shipmentName: string, code: string) {
    const box = await this.prisma.box.findFirst({
      where: { boxLabel: code },
      include: {
        pallet: {
          include: { boxes: true },
        },
        codes: true,
        report: true,
      },
    });

    if (!box) throw new NotFoundException('BOX not found');

    if (box.status !== 'RESERVE') {
      throw new BadRequestException('BOX is not scanned');
    }

    await this.prisma.$transaction([
      this.prisma.codes.updateMany({
        where: { boxId: box.id },
        data: { status: 'IN_STOCK' },
      }),

      this.prisma.box.update({
        where: { id: box.id },
        data: { status: 'ACTIVE' },
      }),
    ]);

    if (box.pallet) {
      const hasReservedBoxes = box.pallet.boxes.some(
        (b) => b.id !== box.id && b.status === 'RESERVE',
      );

      if (!hasReservedBoxes) {
        await this.prisma.pallet.update({
          where: { id: box.pallet.id },
          data: { status: 'ACTIVE' },
        });
      }
    }

    // Удаляем из JSON файла
    await this.removeCodeFromJson(shipmentName, 'BOX', box.id);

    return {
      type: 'BOX',
      label: code,
      unscanned: true,
    };
  }

  async scanPallet(shipmentName: string, code: string) {
    console.log('scanPallet', code);

    const pallet = await this.prisma.pallet.findFirst({
      where: { palletLabel: code },
      include: {
        boxes: {
          include: {
            codes: true,
            report: true,
          },
        },
      },
    });

    if (!pallet) throw new NotFoundException('PALLET not found');

    if (pallet.status !== 'ACTIVE') {
      throw new BadRequestException('PALLET already scanned');
    }

    const hasReservedBoxes = pallet.boxes.some(
      (box) => box.status === 'RESERVE',
    );

    if (hasReservedBoxes) {
      throw new BadRequestException('PALLET contains already scanned BOX');
    }

    await this.prisma.$transaction([
      this.prisma.codes.updateMany({
        where: {
          boxId: { in: pallet.boxes.map((b) => b.id) },
          status: 'IN_STOCK',
        },
        data: { status: 'RESERVE' },
      }),

      this.prisma.box.updateMany({
        where: { palletId: pallet.id },
        data: { status: 'RESERVE' },
      }),

      this.prisma.pallet.update({
        where: { id: pallet.id },
        data: { status: 'RESERVE' },
      }),
    ]);

    const quantity = pallet.boxes.reduce(
      (sum, box) => sum + box.codes.length,
      0,
    );

    // ВАЖНО: Добавляем паллету в JSON
    // Получаем GTIN из первой коробки на паллете
    const firstBox = pallet.boxes[0];
    if (firstBox?.report?.gtin) {
      await this.appendCodeToJson(shipmentName, firstBox.report.gtin, {
        type: 'PALLET',
        id: pallet.palletLabel,
        quantity: quantity,
      });
    }

    return {
      type: 'PALLET',
      label: code,
      quantity,
    };
  }

  async unscanPallet(shipmentName: string, code: string) {
    const pallet = await this.prisma.pallet.findFirst({
      where: { palletLabel: code },
      include: {
        boxes: {
          include: {
            report: true,
          },
        },
      },
    });

    if (!pallet) throw new NotFoundException('PALLET not found');

    if (pallet.status !== 'RESERVE') {
      throw new BadRequestException('PALLET is not scanned');
    }

    await this.prisma.$transaction([
      this.prisma.codes.updateMany({
        where: { box: { palletId: pallet.id } },
        data: { status: 'IN_STOCK' },
      }),

      this.prisma.box.updateMany({
        where: { palletId: pallet.id },
        data: { status: 'ACTIVE' },
      }),

      this.prisma.pallet.update({
        where: { id: pallet.id },
        data: { status: 'ACTIVE' },
      }),
    ]);

    // ВАЖНО: Удаляем паллету из JSON
    const firstBox = pallet.boxes[0];
    if (firstBox?.report?.gtin) {
      await this.removeCodeFromJson(shipmentName, 'PALLET', pallet.id);
    }

    return {
      type: 'PALLET',
      label: code,
      unscanned: true,
    };
  }

  async finalizeShipmentFile(shipmentName: string) {
    const filePath = path.join(this.storagePath, `${shipmentName}.json`);
    const shipment = await this.getJsonFile(shipmentName);

    console.log('filePath', filePath);
    console.log('shipment', shipment);

    if (!Array.isArray(shipment.labels)) {
      throw new Error('В файле отсутствует массив labels');
    }

    const allCodes: string[] = [];
    const processedCodeIds = new Set<string>(); // Чтобы избежать дублирования

    // Проходим по всем labels в новом формате
    for (const label of shipment.labels) {
      const gtin = label.gtin;

      // Если нет кодов - пропускаем
      if (!Array.isArray(label.codes) || label.codes.length === 0) {
        continue;
      }

      // Собираем все УНИКАЛЬНЫЕ коды для обработки
      const codesToProcess = [];
      const codeEntities = [];

      for (const codeData of label.codes) {
        if (codeData.type === 'PALLET') {
          // Для паллеты ищем все коробки в ней и все коды в этих коробках
          const pallet = await this.prisma.pallet.findFirst({
            where: {
              palletLabel: codeData.id,
              report: {
                gtin: gtin,
              },
            },
            include: {
              boxes: {
                include: {
                  codes: true,
                },
              },
              report: true,
            },
          });

          if (pallet) {
            // Добавляем ВСЕ коды из ВСЕХ коробок паллеты
            for (const box of pallet.boxes) {
              for (const code of box.codes) {
                if (!processedCodeIds.has(code.id)) {
                  processedCodeIds.add(code.id);
                  codesToProcess.push({
                    code,
                    box,
                    pallet,
                    type: 'FROM_PALLET',
                  });
                  codeEntities.push(code);
                }
              }
            }
          }
        } else if (codeData.type === 'BOX') {
          // Для отдельной коробки
          const box = await this.prisma.box.findFirst({
            where: {
              boxLabel: codeData.id,
              report: {
                gtin: gtin,
              },
            },
            include: {
              codes: true,
              pallet: {
                include: {
                  boxes: {
                    include: {
                      codes: true,
                    },
                  },
                },
              },
              report: true,
            },
          });

          if (box) {
            // Добавляем ВСЕ коды из коробки
            for (const code of box.codes) {
              if (!processedCodeIds.has(code.id)) {
                processedCodeIds.add(code.id);
                codesToProcess.push({
                  code,
                  box,
                  pallet: box.pallet,
                  type: 'FROM_BOX',
                });
                codeEntities.push(code);
              }
            }
          }
        }
      }

      // Проверяем статусы всех найденных кодов
      for (const codeEntity of codeEntities) {
        if (codeEntity.status !== 'RESERVE') {
          const statusMap = {
            SHIPPED: 'коды уже отгружены',
            ACTIVE: 'коды не отсканированы',
            IN_STOCK: 'коды не отсканированы',
            DAMAGED: 'коды повреждены',
          };

          throw new Error(
            `Код ${codeEntity.code} имеет статус ${codeEntity.status}. ` +
              `${statusMap[codeEntity.status] || 'неподходящий статус'}.`,
          );
        }
      }

      // Группируем по отчетам для обновления статусов
      const reportsMap = new Map();
      const boxesMap = new Map();
      const palletsMap = new Map();

      for (const item of codesToProcess) {
        // Добавляем код в итоговый массив
        if (!allCodes.includes(item.code.code)) {
          allCodes.push(item.code.code);
        }

        // Группируем коды по отчетам для обновления
        if (!reportsMap.has(item.box.reportId)) {
          reportsMap.set(item.box.reportId, {
            reportId: item.box.reportId,
            codeIds: [],
          });
        }
        if (!reportsMap.get(item.box.reportId).codeIds.includes(item.code.id)) {
          reportsMap.get(item.box.reportId).codeIds.push(item.code.id);
        }

        // Группируем коробки
        if (!boxesMap.has(item.box.id)) {
          boxesMap.set(item.box.id, item.box);
        }

        // Группируем паллеты
        if (item.pallet && !palletsMap.has(item.pallet.id)) {
          palletsMap.set(item.pallet.id, item.pallet);
        }
      }

      // Обновляем статусы кодов на SHIPPED
      for (const reportData of reportsMap.values()) {
        await this.prisma.codes.updateMany({
          where: {
            id: { in: reportData.codeIds },
          },
          data: { status: 'SHIPPED' },
        });
      }

      // Обновляем статусы коробок
      for (const box of boxesMap.values()) {
        // Проверяем, все ли коды в коробке отгружены
        const remainingCodes = await this.prisma.codes.count({
          where: {
            boxId: box.id,
            status: { not: 'SHIPPED' },
          },
        });

        await this.prisma.box.update({
          where: { id: box.id },
          data: {
            status: remainingCodes === 0 ? 'SHIPPED' : 'ACTIVE',
          },
        });
      }

      // Обновляем статусы паллет
      for (const pallet of palletsMap.values()) {
        // Проверяем, все ли коробки в паллете отгружены
        const remainingBoxes = await this.prisma.box.count({
          where: {
            palletId: pallet.id,
            status: { not: 'SHIPPED' },
          },
        });

        await this.prisma.pallet.update({
          where: { id: pallet.id },
          data: {
            status: remainingBoxes === 0 ? 'SHIPPED' : 'ACTIVE',
          },
        });
      }

      // Обновляем статусы отчетов
      for (const reportData of reportsMap.values()) {
        const remainingCodes = await this.prisma.codes.count({
          where: {
            reportId: reportData.reportId,
            status: { not: 'SHIPPED' },
          },
        });

        if (remainingCodes === 0) {
          await this.prisma.reports.update({
            where: { id: reportData.reportId },
            data: { status: 'SHIPPED' },
          });
        }
      }
    }

    // Обновляем структуру файла - заменяем labels на массив кодов
    shipment.labels = allCodes;

    // Сохраняем файл обратно
    await fs.writeFile(filePath, JSON.stringify(shipment, null, 2), 'utf-8');

    return {
      filePath,
      labelsCount: allCodes.length,
      message: `Обработано ${allCodes.length} кодов`,
    };
  }
}
