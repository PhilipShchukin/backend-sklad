import { PrismaService } from '@/src/core/prisma/prisma.service';
import { Injectable, Logger } from '@nestjs/common';
import * as ExcelJS from 'exceljs';
import * as fs from 'fs';
import * as path from 'path';
import { create } from 'xmlbuilder2';
import { DeviceSyncService } from './device-sync.service';

@Injectable()
export class ExportService {
  private readonly logger = new Logger(ExportService.name);
  private readonly EXPORT_DIR = path.join(process.cwd(), 'exports');

  // ⚠️ Добавляем новый путь для локального сохранения
  private readonly LOCAL_REPORTS_DIR = 'C:/ПО/reports';

  constructor(
    private readonly prisma: PrismaService,
    private readonly deviceSync: DeviceSyncService,
  ) {
    if (!fs.existsSync(this.EXPORT_DIR)) {
      fs.mkdirSync(this.EXPORT_DIR, { recursive: true });
    }

    if (!fs.existsSync(this.LOCAL_REPORTS_DIR)) {
      fs.mkdirSync(this.LOCAL_REPORTS_DIR, { recursive: true });
    }
  }

  /**
   * Генерация XML по shipment.
   * Правило выбора кодов:
   *  - Берём ТОЛЬКО коробки с isScanned === true (и паллеты, у которых есть хотя бы 1 такая коробка)
   *  - Коды берём из БД (prisma.codes), связанные с этими коробками
   */
  async generateXmlFromShipment(
    shipment: any,
  ): Promise<{ xml: string; filePath: string; fileName: string }> {
    console.log('shipment', shipment);
    // 1) Собираем набор сканированных boxLabels и palletLabels
    const scannedBoxes = new Set<string>();
    const scannedPallets = new Set<string>();

    for (const rep of shipment.selectedReports || []) {
      for (const p of rep.codes?.pallets || []) {
        const scanned = (p.boxes || []).filter((b: any) => !!b.isScanned);

        if (scanned.length > 0 && p.name) {
          scannedPallets.add(p.name);
        }

        for (const b of scanned) {
          if (b.boxLabel) scannedBoxes.add(b.boxLabel);
        }
      }
    }

    // Convert to arrays
    const boxLabels = Array.from(scannedBoxes);
    const palletLabels = Array.from(scannedPallets);

    // 2) Загружаем из БД коробки и паллеты (включая codes)
    const dbBoxes = boxLabels.length
      ? await this.prisma.box.findMany({
          where: { boxLabel: { in: boxLabels } },
          include: { codes: true, pallet: true },
        })
      : [];

    const dbPallets = palletLabels.length
      ? await this.prisma.pallet.findMany({
          where: { palletLabel: { in: palletLabels } },
          include: {
            boxes: {
              include: { codes: true },
            },
          },
        })
      : [];

    // Сделаем map boxLabel -> box (берём из dbPallets сначала, затем из dbBoxes)
    const boxMap = new Map<string, any>();
    for (const p of dbPallets) {
      for (const b of p.boxes || []) {
        if (b?.boxLabel) boxMap.set(b.boxLabel, b);
      }
    }
    for (const b of dbBoxes) {
      if (!boxMap.has(b.boxLabel)) boxMap.set(b.boxLabel, b);
    }

    // 3) Построение XML — по структуре твоего примера
    const doc = create({ version: '1.0', encoding: 'utf-8' }).ele(
      'ns:Registry',
      {
        'xmlns:xsd': 'http://www.w3.org/2001/XMLSchema',
        'xmlns:xsi': 'http://www.w3.org/2001/XMLSchema-instance',
        'xmlns:ns': 'http://masterutm.center-inform.ru/packing',
      },
    );

    // Мы будем строить паллеты в порядке, в котором они идут в shipment.selectedReports
    for (const rep of shipment.selectedReports || []) {
      const palletsFromShipment = rep.codes?.pallets || [];

      for (const pData of palletsFromShipment) {
        // Включаем паллету только если у неё есть сканированная коробка
        const scannedBoxesInPallet = (pData.boxes || []).filter(
          (b: any) => !!b.isScanned,
        );
        if (scannedBoxesInPallet.length === 0) continue;

        const palletEle = doc.ele('ns:Pallet');

        // Barcode — SSCC паллеты
        palletEle
          .ele('ns:Barcode')
          .txt(pData.name ?? '')
          .up();

        // PlaceCount — суммарное количество мест в паллете:
        //   сначала пытаемся взять из DB (если паллета найдена), иначе суммируем count из payload
        const dbPallet = dbPallets.find(
          (pp: any) => pp.palletLabel === pData.name,
        );
        let placeCount = 0;
        if (dbPallet && Array.isArray(dbPallet.boxes)) {
          // суммаризируем по реальным коробкам в БД, но только по тем, которые сканированы
          placeCount = dbPallet.boxes
            .filter((b: any) => scannedBoxes.has(b.boxLabel))
            .reduce((s: number, b: any) => s + (b.codes?.length ?? 0), 0);
          // если placeCount ещё 0, попробуем суммировать по payload.count
          if (placeCount === 0) {
            placeCount = scannedBoxesInPallet.reduce(
              (s: number, b: any) => s + (b.count ?? 0),
              0,
            );
          }
        } else {
          placeCount = scannedBoxesInPallet.reduce(
            (s: number, b: any) => s + (b.count ?? 0),
            0,
          );
        }
        palletEle.ele('ns:PlaceCount').txt(String(placeCount)).up();

        // PackingDate — используем shipDate из shipment, если есть, иначе текущую дату
        const packingDate = (
          shipment.shipDate || new Date().toISOString()
        ).slice(0, 10);
        palletEle.ele('ns:PackingDate').txt(packingDate).up();

        // Boxes
        const boxesEle = palletEle.ele('ns:Boxes');

        for (const bData of scannedBoxesInPallet) {
          const boxLabel = bData.boxLabel;
          const boxFromDb = boxMap.get(boxLabel);

          const boxEle = boxesEle.ele('ns:Box');

          // Barcode
          boxEle
            .ele('ns:Barcode')
            .txt(boxLabel ?? '')
            .up();

          // AlcoholCode — чаще всего это партия/код; ты в примере передавал batch в report
          if (rep.batch) {
            boxEle
              .ele('ns:AlcoholCode')
              .txt(String(rep.contractorEgaisId))
              .up();
          } else if (boxFromDb?.akciz) {
            boxEle
              .ele('ns:AlcoholCode')
              .txt(String(boxFromDb.akciz ?? ''))
              .up();
          } else {
            boxEle.ele('ns:AlcoholCode').txt('').up();
          }

          // PlaceCount — пробуем: 1) длина codes в БД 2) bData.count
          const placeInBox =
            (boxFromDb?.codes?.length ?? 0) || (bData.count ?? 0);
          boxEle.ele('ns:PlaceCount').txt(String(placeInBox)).up();

          // Line (если есть в payload)
          if (bData.line) boxEle.ele('ns:Line').txt(String(bData.line)).up();

          // Party (batch / party)
          // if (rep.batch) boxEle.ele('ns:Party').txt(String(rep.batch)).up();
          if (rep.batch)
            boxEle.ele('ns:Party').txt(String(rep.orderNumber)).up();

          // BottlingDate и PackingDate
          const bottlingDate = (
            rep.manufactureDate ||
            shipment.shipDate ||
            ''
          ).slice(0, 10);
          if (bottlingDate)
            boxEle.ele('ns:BottlingDate').txt(bottlingDate).up();
          boxEle.ele('ns:PackingDate').txt(packingDate).up();

          // MarkCodes -> все коды из БД для этой коробки
          const markCodesEle = boxEle.ele('ns:MarkCodes');

          const codesArr = Array.isArray(boxFromDb?.codes)
            ? boxFromDb.codes
            : [];

          for (const c of codesArr) {
            // c.code может быть длинной строкой - вставляем как текст внутри <ns:Code> ... </ns:Code>
            markCodesEle.ele('ns:Code').txt(String(c.akciz)).up();
          }

          markCodesEle.up(); // /MarkCodes
          boxEle.up(); // /Box
        }

        boxesEle.up(); // /Boxes
        palletEle.up(); // /Pallet
      } // end pallets loop
    } // end reports loop

    const xml = doc.end({ prettyPrint: true });

    // 4) Сохраняем файл
    // const fileName = `report_${shipment.agent}_${shipment.docId}.xml`;
    const fileName = `report_${shipment.docId}.xml`;
    const filePath = path.join(this.EXPORT_DIR, fileName);
    fs.writeFileSync(filePath, xml, 'utf8');

    this.logger.log(`Export XML saved: ${filePath}`);

    console.log('xmlll', xml);

    return { xml, filePath, fileName };
  }

  async generateCsvFromShipment(
    shipment: any,
  ): Promise<{ csv: string; filePath: string; fileName: string }> {
    const rows: string[] = [];

    // header
    rows.push('nomer_partii_1C;pallet_code;carton_code;tax_code');

    // 1. Собираем сканированные коробки и паллеты
    const scannedBoxes = new Set<string>();
    const scannedPallets = new Set<string>();

    for (const rep of shipment.selectedReports || []) {
      for (const p of rep.codes?.pallets || []) {
        const scanned = (p.boxes || []).filter((b: any) => b.isScanned);

        if (scanned.length && p.name) {
          scannedPallets.add(p.name);
        }

        for (const b of scanned) {
          if (b.boxLabel) scannedBoxes.add(b.boxLabel);
        }
      }
    }

    // 2. Загружаем данные из БД
    const dbBoxes = scannedBoxes.size
      ? await this.prisma.box.findMany({
          where: { boxLabel: { in: [...scannedBoxes] } },
          include: { codes: true, pallet: true },
        })
      : [];

    const boxMap = new Map<string, any>();
    for (const box of dbBoxes) {
      boxMap.set(box.boxLabel, box);
    }

    // 3. Формируем CSV
    for (const rep of shipment.selectedReports || []) {
      const partyNumber = rep.batch ?? '';

      for (const pallet of rep.codes?.pallets || []) {
        if (!scannedPallets.has(pallet.name)) continue;

        const scannedBoxesInPallet = (pallet.boxes || []).filter(
          (b: any) => b.isScanned,
        );

        for (const boxPayload of scannedBoxesInPallet) {
          const boxLabel = boxPayload.boxLabel;
          const boxFromDb = boxMap.get(boxLabel);
          const codes = boxFromDb?.codes ?? [];

          for (const code of codes) {
            rows.push(
              [partyNumber, pallet.name, boxLabel, code.akciz].join(';'),
            );
          }
        }
      }
    }

    const csv = rows.join('\n');

    // 4. Сохраняем файл
    const fileName = `report_${shipment.docId}.csv`;
    const filePath = path.join(this.EXPORT_DIR, fileName);

    fs.writeFileSync(filePath, csv, 'utf8');

    this.logger.log(`Export CSV saved: ${filePath}`);

    return { csv, filePath, fileName };
  }

  async generateTxtFromShipment(
    shipment: any,
  ): Promise<{ txt: string; filePath: string; fileName: string }> {
    const rows: string[] = [];

    // header
    rows.push(
      'ЕАН;Код;Наименование;Марка;Короб;Паллета;ШтукВКоробе;НомерПартии',
    );

    // ===== 1. Собираем сканированные коробки и паллеты =====
    const scannedBoxes = new Set<string>();
    const scannedPallets = new Set<string>();

    for (const rep of shipment.selectedReports || []) {
      for (const p of rep.codes?.pallets || []) {
        const scanned = (p.boxes || []).filter((b: any) => b.isScanned);

        if (scanned.length && p.name) {
          scannedPallets.add(p.name);
        }

        for (const b of scanned) {
          if (b.boxLabel) scannedBoxes.add(b.boxLabel);
        }
      }
    }

    // ===== 2. Загружаем коробки из БД =====
    const dbBoxes = scannedBoxes.size
      ? await this.prisma.box.findMany({
          where: { boxLabel: { in: [...scannedBoxes] } },
          include: { codes: true },
        })
      : [];

    const boxMap = new Map<string, any>();
    for (const box of dbBoxes) {
      boxMap.set(box.boxLabel, box);
    }

    // ===== 3. Формируем TXT (ТОЧНО как CSV, но другой формат) =====
    for (const rep of shipment.selectedReports || []) {
      const ean = rep.contractorEgaisId ?? '';
      const name = rep.name ?? '';
      const party = rep.batch ?? '';

      for (const pallet of rep.codes?.pallets || []) {
        if (!scannedPallets.has(pallet.name)) continue;

        const scannedBoxesInPallet = (pallet.boxes || []).filter(
          (b: any) => b.isScanned,
        );

        for (const boxPayload of scannedBoxesInPallet) {
          const boxLabel = boxPayload.boxLabel;
          const boxFromDb = boxMap.get(boxLabel);
          const codes = boxFromDb?.codes ?? [];

          // 👉 источник количества
          const piecesInBox = boxPayload.count ?? rep.quantity ?? '';

          for (const code of codes) {
            rows.push(
              [
                ean, // ЕАН
                '', // Код
                name, // Наименование
                code.akciz, // Марка
                boxLabel, // Короб
                pallet.name, // Паллета
                piecesInBox, // ШтукВКоробе
                party, // НомерПартии
              ].join(';'),
            );
          }
        }
      }
    }

    const txt = rows.join('\n');

    // ===== 4. Сохраняем файл =====
    const fileName = `report_${shipment.docId}.txt`;
    const filePath = path.join(this.EXPORT_DIR, fileName);

    fs.writeFileSync(filePath, txt, 'utf8');

    this.logger.log(`Export TXT saved: ${filePath}`);

    return { txt, filePath, fileName };
  }

  async generateXlsxFromShipment(
    shipment: any,
  ): Promise<{ xlsx: Buffer; filePath: string; fileName: string }> {
    /** ===============================
     * 1. ТОЧНО ТА ЖЕ ЛОГИКА, ЧТО В TXT
     * =============================== */
    const rows: string[] = [];

    rows.push(
      'ЕАН;Код;Наименование;Марка;Короб;Паллета;ШтукВКоробе;НомерПартии',
    );

    const scannedBoxes = new Set<string>();
    const scannedPallets = new Set<string>();

    for (const rep of shipment.selectedReports || []) {
      for (const p of rep.codes?.pallets || []) {
        const scanned = (p.boxes || []).filter((b: any) => b.isScanned);

        if (scanned.length && p.name) scannedPallets.add(p.name);

        for (const b of scanned) {
          if (b.boxLabel) scannedBoxes.add(b.boxLabel);
        }
      }
    }

    const dbBoxes = scannedBoxes.size
      ? await this.prisma.box.findMany({
          where: { boxLabel: { in: [...scannedBoxes] } },
          include: { codes: true },
        })
      : [];

    const boxMap = new Map<string, any>();
    for (const box of dbBoxes) {
      boxMap.set(box.boxLabel, box);
    }

    for (const rep of shipment.selectedReports || []) {
      const ean = rep.contractorEgaisId ?? '';
      const name = rep.name ?? '';
      const party = rep.batch ?? '';

      for (const pallet of rep.codes?.pallets || []) {
        if (!scannedPallets.has(pallet.name)) continue;

        const scannedBoxesInPallet = (pallet.boxes || []).filter(
          (b: any) => b.isScanned,
        );

        for (const boxPayload of scannedBoxesInPallet) {
          const boxLabel = boxPayload.boxLabel;
          const boxFromDb = boxMap.get(boxLabel);
          const codes = boxFromDb?.codes ?? [];

          const piecesInBox = boxPayload.count ?? rep.quantity ?? '';

          for (const code of codes) {
            rows.push(
              [
                ean,
                '',
                name,
                code.akciz,
                boxLabel,
                pallet.name,
                piecesInBox,
                party,
              ].join(';'),
            );
          }
        }
      }
    }

    /** ===============================
     * 2. ПРЕВРАЩАЕМ rows → XLSX
     * =============================== */
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Report');

    for (const row of rows) {
      sheet.addRow(row.split(';'));
    }

    const fileName = `report_${shipment.docId}.xlsx`;
    const filePath = path.join(this.EXPORT_DIR, fileName);

    // ⛔ НИКАКИХ utf8
    await workbook.xlsx.writeFile(filePath);

    const buffer = await workbook.xlsx.writeBuffer();
    const xlsx = Buffer.from(buffer);

    return { xlsx, filePath, fileName };
  }

  async exportCsvFromDeviceFile(filename: string) {
    // 1) берём JSON с телефона
    const shipment = await this.deviceSync.readShipmentFile(filename);

    console.log('exportCsvFromDeviceFile', shipment, filename);

    // 2) используем твою существующую функцию (НЕ ТРОГАЕМ ЕЁ)
    const { csv, fileName } = await this.generateCsvFromShipment(shipment);
    console.log('exportCsvFromcsv', csv, fileName);

    // 3) дополнительно сохраняем в C:/ПО/reports
    const savedPath = this.saveToLocalReportsDir(fileName, csv);

    return {
      csv,
      fileName,
      localPath: savedPath,
    };
  }

  async exportXmlFromDeviceFile(filename: string) {
    // 1) берём JSON с телефона
    const shipment = await this.deviceSync.readShipmentFile(filename);

    console.log('shipment', shipment);

    // 2) используем твою существующую функцию (НЕ ТРОГАЕМ ЕЁ)
    const { xml, fileName } = await this.generateXmlFromShipment(shipment);

    // 3) дополнительно сохраняем в C:/ПО/reports
    const savedPath = this.saveToLocalReportsDir(fileName, xml);

    return {
      xml,
      fileName,
      localPath: savedPath,
    };
  }

  async exportTxtFromDeviceFile(filename: string) {
    // 1) берём JSON с телефона
    const shipment = await this.deviceSync.readShipmentFile(filename);

    console.log('shipment', shipment);

    // 2) используем твою существующую функцию (НЕ ТРОГАЕМ ЕЁ)
    const { txt, fileName } = await this.generateTxtFromShipment(shipment);

    // 3) дополнительно сохраняем в C:/ПО/reports
    const savedPath = this.saveToLocalReportsDir(fileName, txt);

    return {
      txt,
      fileName,
      localPath: savedPath,
    };
  }

  async exportXlsxFromDeviceFile(filename: string) {
    // 1) берём JSON с телефона
    const shipment = await this.deviceSync.readShipmentFile(filename);

    console.log('shipment', shipment);

    // 2) используем твою существующую функцию (НЕ ТРОГАЕМ ЕЁ)
    const { xlsx, fileName } = await this.generateXlsxFromShipment(shipment);

    // 3) дополнительно сохраняем в C:/ПО/reports
    // const savedPath = this.saveToLocalReportsDir(fileName, xlsx);

    return {
      xlsx,
      fileName,
      // localPath: savedPath,
    };
  }

  // -------------------------------------------------------
  // 🆕 2) Сохранение в C:/ПО/reports
  // -------------------------------------------------------

  private saveToLocalReportsDir(fileName: string, xml: string): string {
    const fullPath = path.join(this.LOCAL_REPORTS_DIR, fileName);

    fs.writeFileSync(fullPath, xml, 'utf8');
    this.logger.log(`XML saved to local reports dir: ${fullPath}`);

    return fullPath;
  }
}
