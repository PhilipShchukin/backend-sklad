// src/sync/types/sync.types.ts
export interface BoxData {
  boxLabel: string;
  count: number;
  isScanned: boolean;
}

export interface PalletData {
  name: string;
  boxes: BoxData[];
}

export interface CodesData {
  pallets: PalletData[];
}

export interface ReportData {
  id: string;
  quantity: number;
  batch: string;
  name: string;
  description: string;
  status: string;
  codes: CodesData;
}

export interface ShipmentData {
  filename?: string;
  agent: string;
  shipDate: string;
  code: number;
  creator: string;
  applicationNumber: number;
  closeDate: string;
  invoiceDate: string;
  yearDate: string;
  description: string;
  docId: string;
  selectedReports: ReportData[];
}

export interface SyncResult {
  success: boolean;
  message: string;
  stats: {
    filesProcessed: number;
    reportsUpdated: number;
    palletsUpdated: number;
    boxesUpdated: number;
    codesUpdated: number;
    backupsCreated: number;
  };
  errors: Array<{ file: string; error: string }>;
  warnings: Array<{ file: string; warning: string }>;
}

export interface DeviceStatus {
  connected: boolean;
  message: string;
  filesCount: number;
  sampleFiles: string[];
  lastCheck: string;
  deviceInfo?: {
    model?: string;
    androidVersion?: string;
    storage?: {
      total: string;
      used: string;
      free: string;
    };
  };
}
